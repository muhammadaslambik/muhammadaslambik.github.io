"use client";

import { useEffect, useRef } from "react";

const ALLOWED = new Set(["B", "STRONG", "I", "EM", "U", "BR", "SPAN", "SMALL", "SUB", "SUP", "MARK", "CODE"]);
const DROP = new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED"]);

// Tampilkan hanya tag inline yang aman; tag lain dilepas (isi teksnya tetap).
function sanitize(html: string): string {
  const doc = new DOMParser().parseFromString("<body>" + html + "</body>", "text/html");
  const walk = (node: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType !== 1) continue;
      const el = child as Element;
      if (DROP.has(el.tagName)) {
        el.remove();
        continue;
      }
      if (!ALLOWED.has(el.tagName)) {
        walk(el);
        while (el.firstChild) node.insertBefore(el.firstChild, el);
        el.remove();
        continue;
      }
      for (const a of Array.from(el.attributes)) {
        if (!(el.tagName === "SPAN" && a.name === "class")) el.removeAttribute(a.name);
      }
      walk(el);
    }
  };
  walk(doc.body);
  return doc.body.innerHTML;
}

function clean(html: string): string {
  return html.replace(/(<br\s*\/?>\s*)+$/i, "").replace(/\u200b/g, "").trim();
}

function toggleAccent(root: HTMLElement) {
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0) return;
  const range = sel.getRangeAt(0);
  if (!root.contains(range.commonAncestorContainer)) return;
  let node: Node | null = range.commonAncestorContainer;
  while (node && node !== root) {
    if (node.nodeType === 1 && (node as Element).tagName === "SPAN" && (node as Element).classList.contains("accent")) {
      const span = node as Element;
      while (span.firstChild) span.parentNode!.insertBefore(span.firstChild, span);
      span.remove();
      return;
    }
    node = node.parentNode;
  }
  if (range.collapsed) return;
  const span = document.createElement("span");
  span.className = "accent";
  span.appendChild(range.extractContents());
  range.insertNode(span);
  sel.removeAllRanges();
  const r = document.createRange();
  r.selectNodeContents(span);
  sel.addRange(r);
}

export default function RichField({
  value,
  disabled,
  onChange,
}: {
  value: string;
  disabled?: boolean;
  onChange: (html: string) => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  // Sinkronkan dari luar hanya saat pengguna tidak sedang mengetik di kolom ini.
  useEffect(() => {
    const el = ref.current;
    if (!el || el.contains(document.activeElement)) return;
    const next = sanitize(value);
    if (el.innerHTML !== next) el.innerHTML = next;
  }, [value]);

  const emit = () => {
    if (ref.current) onChange(clean(ref.current.innerHTML));
  };

  const run = (fn: () => void) => {
    ref.current?.focus();
    fn();
    emit();
  };

  const tool = (label: string, title: string, fn: () => void) => (
    <button
      type="button"
      className="ed-btn"
      title={title}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => run(fn)}
      style={{ padding: "2px 10px" }}
    >
      {label}
    </button>
  );

  return (
    <div className="ed-rich">
      <style>{`.ed-rich-body{min-height:84px;padding:8px 10px;border:1px solid rgba(255,255,255,.18);border-radius:8px;outline:none;line-height:1.5;white-space:pre-wrap}.ed-rich-body:focus{border-color:#d9a441}.ed-rich-body .accent{color:#d9a441;font-weight:600}.ed-rich-body[contenteditable=false]{opacity:.5}`}</style>
      <div style={{ display: "flex", gap: 6, marginBottom: 6 }}>
        {tool("B", "Tebal", () => document.execCommand("bold"))}
        {tool("I", "Miring", () => document.execCommand("italic"))}
        {tool("Aksen", "Beri/lepas warna aksen pada teks terpilih", () => ref.current && toggleAccent(ref.current))}
      </div>
      <div
        ref={ref}
        className="ed-rich-body"
        contentEditable={!disabled}
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        onInput={emit}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            document.execCommand("insertLineBreak");
            emit();
          }
        }}
        onPaste={(e) => {
          e.preventDefault();
          document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
        }}
      />
      {disabled ? <span className="ed-help">(tidak ada versi bahasa ini)</span> : null}
    </div>
  );
}
