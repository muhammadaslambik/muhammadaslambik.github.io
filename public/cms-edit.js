/* Penyunting langsung untuk pratinjau admin. Hanya dimuat di /admin/pratinjau/frame. */
(function () {
  if (window.__cmsEdit) return;
  window.__cmsEdit = true;

  var ORIGIN = window.location.origin;
  var editing = true;
  var current = null;
  var selected = null;

  // ---- mode Lihat & pengaman pratinjau ----
  var realFetch = window.fetch;
  if (realFetch) {
    window.fetch = function (input) {
      var url = typeof input === "string" ? input : input && input.url ? input.url : "";
      if (/staticforms\.dev/i.test(url)) {
        return Promise.resolve(
          new Response(JSON.stringify({ success: true, message: "Pratinjau: formulir tidak dikirim." }), {
            status: 200,
            headers: { "Content-Type": "application/json" }
          })
        );
      }
      return realFetch.apply(this, arguments);
    };
  }

  function chromeToggle(t) {
    return !!(t.closest && t.closest(".navmenu-toggle"));
  }

  function viewClick(e) {
    var t = e.target;
    if (!(t instanceof Element)) return;
    var a = t.closest("a[href]");
    if (!a) return;
    var raw = a.getAttribute("href") || "";
    if (raw.charAt(0) === "#") {
      e.preventDefault();
      var id = raw.slice(1);
      try { id = decodeURIComponent(id); } catch (err) {}
      if (!id) { window.scrollTo(0, 0); return; }
      var target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (/^(mailto:|tel:)/i.test(raw)) return;
    e.preventDefault();
    if (!/^javascript:/i.test(raw)) window.open(a.href, "_blank", "noopener");
  }

  document.addEventListener(
    "submit",
    function (e) {
      if (!editing) e.preventDefault();
    },
    true
  );


  var style = document.createElement("style");
  style.textContent = [
    "html.cms-on [data-cms-key]{cursor:text}",
    "html.cms-on [data-cms-key]:hover{outline:2px dashed rgba(217,164,65,.95);outline-offset:2px}",
    "html.cms-on [data-cms-a]:hover,html.cms-on [data-cms-menu]:hover{outline:2px dashed rgba(94,170,255,.95);outline-offset:2px;cursor:pointer}",
    "html.cms-on [data-cms-project]:hover{outline:2px solid rgba(62,207,142,.9);outline-offset:2px;cursor:pointer}",
    "html.cms-on .cms-selected{outline:2px solid #d9a441!important;outline-offset:2px}",
    "html.cms-on .cms-editing{outline:2px solid #d9a441!important;outline-offset:2px;background:rgba(217,164,65,.12);caret-color:#d9a441;cursor:text}",
    "html.cms-on *{scroll-behavior:auto!important}"
  ].join("\n");
  document.head.appendChild(style);
  document.documentElement.classList.add("cms-on");

  function send(msg) {
    msg.source = "cms-frame";
    window.parent.postMessage(msg, ORIGIN);
  }

  function textEl(t) {
    return t.closest ? t.closest("[data-cms-key]") : null;
  }

  function attrItems(t) {
    var items = [];
    var el = t.closest ? t.closest("[data-cms-a]") : null;
    while (el) {
      var pairs = (el.getAttribute("data-cms-a") || "").split("|");
      for (var i = 0; i < pairs.length; i++) {
        var eq = pairs[i].indexOf("=");
        if (eq < 1) continue;
        var attr = pairs[i].slice(0, eq);
        items.push({
          key: pairs[i].slice(eq + 1),
          attr: attr,
          value: el.getAttribute(attr) || "",
          tag: el.tagName.toLowerCase()
        });
      }
      el = el.parentElement ? el.parentElement.closest("[data-cms-a]") : null;
    }
    return items;
  }

  function spanValue(key, lang) {
    var el = document.querySelector('[data-cms-key="' + key + '"][data-cms-lang="' + lang + '"]');
    return el ? el.innerHTML : null;
  }

  function clean(html) {
    return html.replace(/(<br\s*\/?>\s*)+$/i, "").replace(/\u200b/g, "").trim();
  }

  function passthrough(t) {
    // Tombol bahasa EN/ID milik situs dibiarkan bekerja
    var b = t.closest ? t.closest("button, a, [role='button']") : null;
    if (!b) return false;
    var txt = (b.textContent || "").replace(/\s+/g, "").toUpperCase();
    return txt === "EN" || txt === "ID";
  }

  function select(target, te) {
    if (selected) selected.classList.remove("cms-selected");
    selected = te || target.closest("[data-cms-a],[data-cms-project],[data-cms-menu]") || null;
    if (selected && !te) selected.classList.add("cms-selected");
    var proj = target.closest ? target.closest("[data-cms-project]") : null;
    var heading = proj ? proj.querySelector("h3") : null;
    send({
      type: "select",
      text: te
        ? {
            key: te.getAttribute("data-cms-key"),
            en: spanValue(te.getAttribute("data-cms-key"), "en"),
            id: spanValue(te.getAttribute("data-cms-key"), "id")
          }
        : null,
      attrs: attrItems(target),
      project: proj
        ? { id: Number(proj.getAttribute("data-cms-project")), title: heading ? heading.textContent : "" }
        : null,
      menu: Boolean(target.closest && target.closest("[data-cms-menu]"))
    });
  }

  function startEdit(el, ev) {
    if (current === el) return;
    if (current) stopEdit();
    current = el;
    el.__orig = el.innerHTML;
    el.setAttribute("contenteditable", "true");
    el.classList.add("cms-editing");
    el.focus();
    var range = null;
    if (document.caretRangeFromPoint) range = document.caretRangeFromPoint(ev.clientX, ev.clientY);
    if (range) {
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
  }

  function stopEdit() {
    if (!current) return;
    var el = current;
    current = null;
    el.removeAttribute("contenteditable");
    el.classList.remove("cms-editing");
    var v = clean(el.innerHTML);
    if (v !== clean(el.__orig || "")) {
      send({ type: "edit", key: el.getAttribute("data-cms-key"), lang: el.getAttribute("data-cms-lang"), value: v });
    }
  }

  document.addEventListener(
    "click",
    function (e) {
      if (!editing) {
        viewClick(e);
        return;
      }
      var t = e.target;
      if (!(t instanceof Element)) return;
      if (e.altKey || chromeToggle(t) || passthrough(t)) return;
      if (current && current.contains(t)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      e.preventDefault();
      e.stopImmediatePropagation();
      var te = textEl(t);
      if (te) startEdit(te, e);
      else if (current) stopEdit();
      select(t, te);
    },
    true
  );

  document.addEventListener(
    "submit",
    function (e) {
      if (editing) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    true
  );

  document.addEventListener(
    "input",
    function (e) {
      if (!current || e.target !== current) return;
      send({
        type: "edit",
        key: current.getAttribute("data-cms-key"),
        lang: current.getAttribute("data-cms-lang"),
        value: clean(current.innerHTML)
      });
    },
    true
  );

  document.addEventListener(
    "keydown",
    function (e) {
      if (!current || !current.contains(e.target)) return;
      e.stopPropagation();
      if (e.key === "Enter") {
        e.preventDefault();
        document.execCommand("insertLineBreak");
      } else if (e.key === "Escape") {
        e.preventDefault();
        current.blur();
      } else if (e.key === " " && current.closest("button,a")) {
        e.preventDefault();
        document.execCommand("insertText", false, " ");
      }
    },
    true
  );

  document.addEventListener(
    "keyup",
    function (e) {
      if (current && current.contains(e.target)) e.stopPropagation();
    },
    true
  );

  document.addEventListener(
    "paste",
    function (e) {
      if (!current || !current.contains(e.target)) return;
      e.preventDefault();
      var txt = (e.clipboardData || window.clipboardData).getData("text/plain");
      document.execCommand("insertText", false, txt);
    },
    true
  );

  document.addEventListener(
    "focusout",
    function (e) {
      if (current && e.target === current) stopEdit();
    },
    true
  );

  function applyLang(lang) {
    var btns = document.querySelectorAll("button, a, [role='button']");
    for (var i = 0; i < btns.length; i++) {
      var txt = (btns[i].textContent || "").replace(/\s+/g, "").toUpperCase();
      if (txt === lang.toUpperCase()) {
        btns[i].click();
        return;
      }
    }
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang);
  }

  window.addEventListener("message", function (e) {
    if (e.origin !== ORIGIN || e.source !== window.parent) return;
    var m = e.data;
    if (!m || typeof m !== "object") return;

    if (m.type === "mode") {
      editing = Boolean(m.editing);
      document.documentElement.classList.toggle("cms-on", editing);
      if (!editing) {
        stopEdit();
        if (selected) selected.classList.remove("cms-selected");
        selected = null;
      }
    } else if (m.type === "setText") {
      var el = document.querySelector('[data-cms-key="' + m.key + '"][data-cms-lang="' + m.lang + '"]');
      if (el && el !== current) el.innerHTML = m.value;
    } else if (m.type === "setAttr") {
      var holders = document.querySelectorAll("[data-cms-a]");
      for (var i = 0; i < holders.length; i++) {
        var pairs = (holders[i].getAttribute("data-cms-a") || "").split("|");
        for (var j = 0; j < pairs.length; j++) {
          if (pairs[j] === m.attr + "=" + m.key) holders[i].setAttribute(m.attr, m.value);
        }
      }
    } else if (m.type === "scrollTo") {
      if (m.id === "__top") window.scrollTo(0, 0);
      else if (m.id === "__bottom") window.scrollTo(0, document.documentElement.scrollHeight);
      else {
        var target = document.getElementById(m.id);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (m.type === "lang") {
      applyLang(m.lang === "id" ? "id" : "en");
    }
  });

  send({ type: "ready" });
})();
