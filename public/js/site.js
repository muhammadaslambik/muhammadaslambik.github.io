(function () {
  var root = document.documentElement;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* BAHASA */
  var filterCat = null; // kategori terpilih (teks), null = semua
  function setLang(lang) {
    lang = lang === 'id' ? 'id' : 'en';
    root.dataset.lang = lang;
    root.setAttribute('lang', lang);
    $$('.lang-toggle button').forEach(function (b) { b.classList.toggle('active', b.dataset.setlang === lang); });
    $$('[data-placeholder-en]').forEach(function (f) { f.placeholder = lang === 'id' ? f.dataset.placeholderId : f.dataset.placeholderEn; });
    store('ma_lang', lang);
    buildFilters();
  }
  $$('.lang-toggle button').forEach(function (b) { b.addEventListener('click', function () { filterCat = null; setLang(b.dataset.setlang); }); });

  /* MENU PONSEL */
  var toggle = $('.navmenu-toggle'), mobile = $('.mobile-menu');
  function closeMenu() { if (!toggle || !mobile) return; toggle.classList.remove('is-open'); mobile.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
  if (toggle && mobile) {
    toggle.addEventListener('click', function () {
      var open = mobile.classList.toggle('is-open');
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
    $$('a', mobile).forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('click', function (e) { if (mobile.classList.contains('is-open') && !mobile.contains(e.target) && !toggle.contains(e.target)) closeMenu(); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1024) closeMenu(); });
  }

  /* SOROTAN MENU SAAT SCROLL */
  function ids() {
    var seen = {}, out = [];
    $$('[data-navlink]').forEach(function (a) {
      var h = a.getAttribute('href') || '';
      if (h.charAt(0) === '#' && h.length > 1 && !seen[h] && document.getElementById(h.slice(1))) { seen[h] = 1; out.push(h.slice(1)); }
    });
    return out;
  }
  function spy() {
    var list = ids(); if (!list.length) return;
    var y = window.scrollY, current = list[0];
    if (y >= 100) {
      var head = $('body > header'), hh = head ? head.offsetHeight : 68, th = y + hh + 120;
      list.forEach(function (id) { var el = document.getElementById(id); if (el && el.getBoundingClientRect().top + y <= th) current = id; });
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 80) current = list[list.length - 1];
    }
    $$('[data-navlink]').forEach(function (a) {
      var on = a.getAttribute('href') === '#' + current;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', spy, { passive: true });
  window.addEventListener('resize', spy);

  /* FILTER PROYEK (kategori dibaca dari teks kartu, jadi ikut berubah bila diedit di CMS) */
  function catOf(card, lang) {
    var s = $('.proj-cat span[data-i18n="' + lang + '"]', card);
    return s ? s.textContent.trim() : '';
  }
  function buildFilters() {
    var box = $('#project-filters'); if (!box) return;
    var lang = root.dataset.lang === 'id' ? 'id' : 'en';
    var cards = $$('#project-grid .proj-card');
    var cats = [];
    cards.forEach(function (c) { var t = catOf(c, lang); if (t && cats.indexOf(t) < 0) cats.push(t); });
    var all = lang === 'id' ? 'Semua' : 'All';
    if (filterCat !== null && cats.indexOf(filterCat) < 0) filterCat = null;
    box.innerHTML = '';
    [all].concat(cats).forEach(function (label, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = label;
      var val = i === 0 ? null : label;
      if (val === filterCat) b.className = 'active';
      b.addEventListener('click', function () { filterCat = val; buildFilters(); });
      box.appendChild(b);
    });
    cards.forEach(function (c) { c.hidden = filterCat !== null && catOf(c, lang) !== filterCat; });
  }

  /* SALURAN KONTAK */
  $$('[data-channel]').forEach(function (b) {
    b.addEventListener('click', function () {
      var lang = root.dataset.lang === 'id' ? 'id' : 'en';
      var msg = $('#contact-message');
      if (msg) msg.value = b.getAttribute('data-msg-' + lang) || '';
      var st = $('#contact-status'); if (st) { st.className = 'form-status'; st.textContent = ''; }
      var c = document.getElementById('contact'); if (c) c.scrollIntoView({ behavior: 'smooth' });
      setTimeout(function () { if (msg) msg.focus(); }, 450);
    });
  });

  /* FORM (Static Forms) */
  var form = $('#contact-form'), submit = $('#contact-submit'), status = $('#contact-status');
  function say(text, kind) { if (!status) return; status.textContent = text; status.className = 'form-status show ' + kind; }
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lang = root.dataset.lang === 'id' ? 'id' : 'en';
      var key = (form.querySelector('[name="apiKey"]') || {}).value;
      if (!key) { say(lang === 'id' ? 'Form belum dikonfigurasi.' : 'The form is not configured yet.', 'err'); return; }
      submit.disabled = true;
      say(lang === 'id' ? 'Mengirim pesan...' : 'Sending message...', 'ok');
      fetch('https://api.staticforms.dev/submit', { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (res.ok && res.j.success !== false) {
            form.reset();
            say(lang === 'id' ? '✓ Pesan berhasil dikirim. Terima kasih!' : '✓ Message sent successfully. Thank you!', 'ok');
          } else throw new Error(res.j.message || 'Request failed');
        })
        .catch(function (err) {
          console.error('Static Forms error:', err);
          say(lang === 'id' ? 'Gagal mengirim pesan. Silakan coba lagi.' : 'Could not send the message. Please try again.', 'err');
        })
        .then(function () { submit.disabled = false; });
    });
  }

  setLang(store('ma_lang') || 'en');
  spy();
})();
