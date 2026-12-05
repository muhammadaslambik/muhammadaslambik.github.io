"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { saveInline, type InlineChange } from "../actions-site";
import LockToggle from "../LockToggle";
import MenuPanel from "./MenuPanel";
import { htmlToPlain, plainToHtml } from "../../../lib/rich-text-lite";
import { CUSTOM_ID, DEVICES, deviceById } from "../../../lib/devices";

type PageInfo = { id: string; label: string; sections: Array<{ id: string; label: string }> };
type Pending = Record<string, { en?: string; id?: string; v?: string }>;
type AttrItem = { key: string; attr: string; value: string; tag: string };
type Selection = {
  text: { key: string; en: string | null; id: string | null } | null;
  attrs: AttrItem[];
  project: { id: number; title: string } | null;
  menu: boolean;
};

const ZOOMS = [100, 75, 50, 25];

export default function Editor({ pages }: { pages: PageInfo[] }) {
  const [pageId, setPageId] = useState(pages[0]?.id ?? "index");
  const [deviceId, setDeviceId] = useState("fill");
  const [custom, setCustom] = useState({ w: 390, h: 844 });
  const [rotated, setRotated] = useState(false);
  const [zoom, setZoom] = useState<"fit" | number>("fit");
  const [mode, setMode] = useState<"edit" | "view">("edit");
  const [tab, setTab] = useState<"isian" | "struktur">("isian");
  const [lang, setLang] = useState<"en" | "id">("en");
  const [pending, setPending] = useState<Pending>({});
  const [selection, setSelection] = useState<Selection | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ ok: boolean; text: string } | null>(null);
  const [canvas, setCanvas] = useState({ w: 900, h: 600 });
  const [frameKey, setFrameKey] = useState(0);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef(mode);
  modeRef.current = mode;

  const post = useCallback((msg: Record<string, unknown>) => {
    iframeRef.current?.contentWindow?.postMessage(msg, window.location.origin);
  }, []);

  // ukuran area kanvas
  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const update = () => setCanvas({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // pesan dari iframe
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.source !== iframeRef.current?.contentWindow) return;
      const m = e.data as {
        source?: string;
        type?: string;
        key?: string;
        lang?: "en" | "id";
        value?: string;
        text?: Selection["text"];
        attrs?: AttrItem[];
        project?: Selection["project"];
        menu?: boolean;
      } | null;
      if (!m || m.source !== "cms-frame") return;

      if (m.type === "ready") {
        post({ type: "mode", editing: modeRef.current === "edit" });
      } else if (m.type === "select") {
        setSelection({ text: m.text ?? null, attrs: m.attrs ?? [], project: m.project ?? null, menu: Boolean(m.menu) });
        setTab("isian");
      } else if (m.type === "edit" && m.key && m.lang && typeof m.value === "string") {
        const { key, lang: l, value } = m;
        setPending((p) => ({ ...p, [key]: { ...p[key], [l]: value } }));
        setSelection((s) => (s && s.text && s.text.key === key ? { ...s, text: { ...s.text, [l]: value } } : s));
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [post]);

  useEffect(() => {
    post({ type: "mode", editing: mode === "edit" });
  }, [mode, post]);

  const count = Object.keys(pending).length;

  useEffect(() => {
    if (count === 0) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [count]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 6000);
    return () => window.clearTimeout(t);
  }, [toast]);

  const editText = (key: string, l: "en" | "id", value: string) => {
    setPending((p) => ({ ...p, [key]: { ...p[key], [l]: value } }));
    setSelection((s) => (s && s.text ? { ...s, text: { ...s.text, [l]: value } } : s));
    post({ type: "setText", key, lang: l, value });
  };

  const editAttr = (item: AttrItem, value: string) => {
    setPending((p) => ({ ...p, [item.key]: { ...p[item.key], v: value } }));
    setSelection((s) =>
      s ? { ...s, attrs: s.attrs.map((a) => (a.key === item.key ? { ...a, value } : a)) } : s,
    );
    post({ type: "setAttr", key: item.key, attr: item.attr, value });
  };

  const save = async () => {
    const changes: InlineChange[] = [];
    for (const [key, p] of Object.entries(pending)) {
      if (p.en !== undefined) changes.push({ key, field: "en", value: p.en });
      if (p.id !== undefined) changes.push({ key, field: "id", value: p.id });
      if (p.v !== undefined) changes.push({ key, field: "v", value: p.v });
    }
    if (changes.length === 0) return;
    setSaving(true);
    try {
      const res = await saveInline(changes);
      setToast({ ok: res.ok, text: res.message });
      if (res.ok) setPending({});
    } catch {
      setToast({ ok: false, text: "Gagal menyimpan. Periksa koneksi lalu coba lagi." });
    } finally {
      setSaving(false);
    }
  };

  const changePage = (id: string) => {
    if (count > 0 && !window.confirm("Ada perubahan yang belum disimpan. Pindah halaman dan buang perubahan?")) return;
    setPending({});
    setSelection(null);
    setPageId(id);
  };

  const reload = () => {
    if (count > 0 && !window.confirm("Ada perubahan yang belum disimpan. Muat ulang dan buang perubahan?")) return;
    setPending({});
    setSelection(null);
    setFrameKey((k) => k + 1);
  };

  // ukuran perangkat
  const device = deviceById(deviceId);
  let w = deviceId === CUSTOM_ID ? custom.w : device.w;
  let h = deviceId === CUSTOM_ID ? custom.h : device.h;
  if (rotated && device.kind !== "fill") [w, h] = [h, w];
  const fill = device.kind === "fill";
  const bezel = fill ? 0 : device.kind === "phone" ? 12 : device.kind === "tablet" ? 14 : 0;
  const pad = 48;
  let scale = 1;
  if (!fill) {
    const fit = Math.min(1, (canvas.w - pad) / (w + bezel * 2), (canvas.h - pad) / (h + bezel * 2));
    scale = zoom === "fit" ? Math.max(0.1, fit) : zoom / 100;
  }

  const sel = selection;
  const textVal = (key: string, l: "en" | "id", fallback: string | null) => {
    const p = pending[key];
    const v = p ? p[l] : undefined;
    return v !== undefined ? v : fallback;
  };

  const frameSrc = `/admin/pratinjau/frame?page=${encodeURIComponent(pageId)}`;
  const currentPage = pages.find((p) => p.id === pageId);

  return (
    <div className="ed">
      <header className="ed-top">
        <Link href="/admin" className="ed-btn" title="Kembali ke admin">← Admin</Link>
        <strong className="ed-title">Pratinjau &amp; Editor</strong>

        {pages.length > 1 ? (
          <select className="ed-select" value={pageId} onChange={(e) => changePage(e.target.value)} aria-label="Halaman">
            {pages.map((p) => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>
        ) : null}

        <div className="ed-seg" role="group" aria-label="Mode">
          <button type="button" className={mode === "edit" ? "is-on" : ""} onClick={() => setMode("edit")}>Edit</button>
          <button type="button" className={mode === "view" ? "is-on" : ""} onClick={() => setMode("view")}>Lihat</button>
        </div>

        <div className="ed-seg" role="group" aria-label="Bahasa">
          <button type="button" className={lang === "en" ? "is-on" : ""} onClick={() => { setLang("en"); post({ type: "lang", lang: "en" }); }}>EN</button>
          <button type="button" className={lang === "id" ? "is-on" : ""} onClick={() => { setLang("id"); post({ type: "lang", lang: "id" }); }}>ID</button>
        </div>

        <select className="ed-select" value={deviceId} onChange={(e) => { setDeviceId(e.target.value); setRotated(false); }} aria-label="Perangkat">
          {(["Desktop", "Tablet", "Ponsel"] as const).map((g) => (
            <optgroup key={g} label={g}>
              {DEVICES.filter((d) => d.group === g).map((d) => (
                <option key={d.id} value={d.id}>{d.label}</option>
              ))}
            </optgroup>
          ))}
          <option value={CUSTOM_ID}>Ukuran kustom…</option>
        </select>

        {!fill ? (
          <>
            <input
              className="ed-num"
              type="number"
              min={200}
              max={4000}
              value={w}
              disabled={deviceId !== CUSTOM_ID}
              onChange={(e) => setCustom((c) => (rotated ? { ...c, h: Number(e.target.value) || c.h } : { ...c, w: Number(e.target.value) || c.w }))}
              aria-label="Lebar"
            />
            <span className="ed-x">×</span>
            <input
              className="ed-num"
              type="number"
              min={200}
              max={4000}
              value={h}
              disabled={deviceId !== CUSTOM_ID}
              onChange={(e) => setCustom((c) => (rotated ? { ...c, w: Number(e.target.value) || c.w } : { ...c, h: Number(e.target.value) || c.h }))}
              aria-label="Tinggi"
            />
            <button type="button" className="ed-btn" onClick={() => setRotated((r) => !r)} title="Putar perangkat">⟳ Putar</button>
            <select
              className="ed-select"
              value={zoom === "fit" ? "fit" : String(zoom)}
              onChange={(e) => setZoom(e.target.value === "fit" ? "fit" : Number(e.target.value))}
              aria-label="Zoom"
            >
              <option value="fit">Fit ({Math.round(scale * 100)}%)</option>
              {ZOOMS.map((z) => (
                <option key={z} value={z}>{z}%</option>
              ))}
            </select>
          </>
        ) : null}

        <span className="ed-spacer" />
        <button type="button" className="ed-btn" onClick={reload} title="Muat ulang dari database">↻ Muat ulang</button>
        <a className="ed-btn" href="https://muhammadaslambik.github.io" target="_blank" rel="noopener noreferrer">Situs ↗</a>
        <span className={`ed-count${count ? " has" : ""}`}>{count ? `${count} belum disimpan` : "Semua tersimpan"}</span>
        <button type="button" className="ed-save" onClick={save} disabled={saving || count === 0}>
          {saving ? "Menyimpan…" : "Simpan"}
        </button>
      </header>

      {toast ? (
        <div className={`ed-toast ${toast.ok ? "ok" : "bad"}`} role="status" onClick={() => setToast(null)}>{toast.text}</div>
      ) : null}

      <div className="ed-body">
        <div ref={canvasRef} className={`ed-canvas${fill ? " is-fill" : ""}`}>
          {pages.length === 0 ? (
            <p className="ed-empty">Belum ada template. Jalankan <code>npm run extract</code> lalu <code>npm run db:seed-content</code>.</p>
          ) : (
            <div
              className={`ed-bezel is-${device.kind}`}
              style={fill ? { width: "100%", height: "100%" } : { padding: bezel, width: w * scale + bezel * 2, height: h * scale + bezel * 2 }}
            >
              <div className="ed-screen" style={fill ? { width: "100%", height: "100%" } : { width: w * scale, height: h * scale }}>
                <iframe
                  key={`${pageId}-${frameKey}`}
                  ref={iframeRef}
                  src={frameSrc}
                  title="Pratinjau situs"
                  style={fill ? { width: "100%", height: "100%", border: 0 } : { width: w, height: h, border: 0, transform: `scale(${scale})`, transformOrigin: "0 0" }}
                  onLoad={() => post({ type: "mode", editing: modeRef.current === "edit" })}
                />
              </div>
            </div>
          )}
        </div>

        <aside className="ed-side">
          <div className="ed-tabs" role="tablist">
            <button type="button" role="tab" className={tab === "isian" ? "is-on" : ""} onClick={() => setTab("isian")}>Isian</button>
            <button type="button" role="tab" className={tab === "struktur" ? "is-on" : ""} onClick={() => setTab("struktur")}>Struktur</button>
          </div>

          {tab === "struktur" ? (
            <div className="ed-panel">
              <p className="ed-help">Lompat ke bagian halaman di kanvas.</p>
              <ul className="ed-outline">
                <li><button type="button" onClick={() => post({ type: "scrollTo", id: "__top" })}>Atas halaman</button></li>
                {(currentPage?.sections ?? []).map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => post({ type: "scrollTo", id: s.id === "header" ? "__top" : s.id === "footer" ? "__bottom" : s.id })}
                    >
                      {s.label}
                    </button>
                  </li>
                ))}
                {pageId === "index" ? (
                  <li><button type="button" onClick={() => post({ type: "scrollTo", id: "apps" })}>Aplikasi &amp; Situs Web</button></li>
                ) : null}
                <li><button type="button" onClick={() => post({ type: "scrollTo", id: "__bottom" })}>Bawah halaman</button></li>
              </ul>
              <p className="ed-help">
                Bagian lain: <Link href="/admin/halaman">Halaman &amp; Teks</Link> · <Link href="/admin/menu">Menu</Link> ·{" "}
                <Link href="/admin/pengaturan">Pengaturan Situs</Link>
              </p>
            </div>
          ) : !sel ? (
            <div className="ed-panel">
              <p className="ed-help">
                <strong>Klik teks</strong> di halaman untuk mengetik langsung. <strong>Klik tombol, tautan, atau gambar</strong> untuk mengubah
                alamatnya. Klik kartu proyek untuk membuka formulirnya. Pindah ke EN atau ID di bilah atas untuk mengedit bahasa lain.
              </p>
              <p className="ed-help">Perubahan baru tersimpan setelah Anda menekan <strong>Simpan</strong>.</p>
              <p className="ed-help"><strong>Alt + klik</strong> menjalankan tombol seperti biasa saat mode Edit. Mode <strong>Lihat</strong>: situs bisa diklik, menu bisa dibuka-tutup, tautan luar terbuka di tab baru, dan formulir tidak benar-benar terkirim.</p>
            </div>
          ) : (
            <div className="ed-panel">
              {sel.text ? (
                <section className="ed-group">
                  <h3>Teks</h3>
                  <code className="ed-key">{sel.text.key}</code>
                  <label>
                    <span>English</span>
                    <textarea
                      rows={4}
                      value={htmlToPlain(textVal(sel.text.key, "en", sel.text.en) ?? "")}
                      disabled={sel.text.en === null}
                      placeholder={sel.text.en === null ? "(tidak ada versi bahasa ini)" : ""}
                      onChange={(e) => editText(sel.text!.key, "en", plainToHtml(e.target.value))}
                    />
                  </label>
                  <label>
                    <span>Indonesia</span>
                    <textarea
                      rows={4}
                      value={htmlToPlain(textVal(sel.text.key, "id", sel.text.id) ?? "")}
                      disabled={sel.text.id === null}
                      placeholder={sel.text.id === null ? "(tidak ada versi bahasa ini)" : ""}
                      onChange={(e) => editText(sel.text!.key, "id", plainToHtml(e.target.value))}
                    />
                  </label>
                  <p className="ed-help">Enter = baris baru. Format: {"{{aksen}}"}, **tebal**, __miring__.</p>
                  <LockToggle key={sel.text.key} slotKey={sel.text.key} className="ed-btn" />
                  <p className="ed-help">Terkunci: terjemahan tidak ditimpa otomatis saat bahasa lain diedit.</p>
                </section>
              ) : null}

              {sel.attrs.map((a) => (
                <section key={`${a.key}-${a.attr}`} className="ed-group">
                  <h3>{a.tag === "img" ? "Gambar" : a.tag === "a" ? "Tautan" : `Atribut ${a.attr}`}</h3>
                  <code className="ed-key">{a.key} · {a.attr}</code>
                  <input
                    type="text"
                    value={pending[a.key]?.v ?? a.value}
                    onChange={(e) => editAttr(a, e.target.value)}
                    placeholder="https://…  atau  #bagian"
                  />
                </section>
              ))}

              {sel.project ? (
                <section className="ed-group">
                  <h3>Kartu proyek</h3>
                  <p className="ed-help">{sel.project.title}</p>
                  <a className="ed-btn ed-btn-gold" href={`/admin/projects/${sel.project.id}`} target="_blank" rel="noopener noreferrer">
                    Edit proyek ↗
                  </a>
                </section>
              ) : null}

              {sel.menu ? (
                <section className="ed-group">
                  <h3>Menu navigasi</h3>
                  <MenuPanel onSaved={(msg) => { setToast({ ok: true, text: msg }); if (count === 0) setFrameKey((k) => k + 1); }} />
                  <a className="ed-btn ed-btn-gold" href="/admin/menu" target="_blank" rel="noopener noreferrer">Atur menu ↗</a>
                </section>
              ) : null}

              {!sel.text && sel.attrs.length === 0 && !sel.project && !sel.menu ? (
                <p className="ed-help">Bagian ini tidak punya isian yang bisa diedit di sini.</p>
              ) : null}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
