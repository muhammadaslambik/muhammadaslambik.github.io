"use client";

import { useEffect, useRef, useState } from "react";

type Kind = "desktop" | "tablet" | "phone";
type View = Kind | "all";

const DEV: Record<Kind, { label: string; w: number; h: number; bezel: number }> = {
  desktop: { label: "Desktop", w: 1440, h: 900, bezel: 0 },
  tablet: { label: "Tablet", w: 820, h: 1180, bezel: 14 },
  phone: { label: "Ponsel", w: 390, h: 844, bezel: 12 },
};
const ORDER: Kind[] = ["desktop", "tablet", "phone"];
const GAP = 28;
const LABEL = 26;
const CHROME = 30;
const PAD = 24;
const ZOOMS = [100, 75, 50, 25];

function size(kind: Kind, rotated: boolean) {
  const d = DEV[kind];
  const [w, h] = rotated && kind !== "desktop" ? [d.h, d.w] : [d.w, d.h];
  return { w, h, ow: w + d.bezel * 2, oh: h + d.bezel * 2 + (kind === "desktop" ? CHROME : 0) };
}

// Tinjau: simulasi tampilan situs di desktop, tablet, dan ponsel (bisa diklik, tidak mengedit).
export default function Preview({
  src,
  lang,
  pending,
  reloadKey,
}: {
  src: string;
  lang: "en" | "id";
  pending: number;
  reloadKey: number;
}) {
  const [view, setView] = useState<View>("all");
  const [rotated, setRotated] = useState(false);
  const [zoom, setZoom] = useState<"fit" | number>("fit");
  const [canvas, setCanvas] = useState({ w: 900, h: 600 });

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const frames = useRef(new Map<Kind, HTMLIFrameElement>());
  const langRef = useRef(lang);
  langRef.current = lang;

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const update = () => setCanvas({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const postTo = (el: HTMLIFrameElement | null | undefined, msg: Record<string, unknown>) => {
    el?.contentWindow?.postMessage(msg, window.location.origin);
  };

  useEffect(() => {
    frames.current.forEach((el) => postTo(el, { type: "lang", lang }));
  }, [lang]);

  const items: Kind[] = view === "all" ? ORDER : [view];
  const rot = view !== "all" && rotated;
  const dims = items.map((k) => size(k, rot));
  const totalW = dims.reduce((a, d) => a + d.ow, 0) + GAP * (items.length - 1);
  const maxH = Math.max(...dims.map((d) => d.oh)) + LABEL;
  const fit = Math.min(1, (canvas.w - PAD * 2) / totalW, (canvas.h - PAD * 2) / maxH);
  const scale = zoom === "fit" ? Math.max(0.1, fit) : zoom / 100;

  const seg = (id: View, label: string) => (
    <button type="button" className={view === id ? "is-on" : ""} onClick={() => { setView(id); setRotated(false); }}>
      {label}
    </button>
  );

  return (
    <div style={{ flex: 1, minWidth: 0, minHeight: 0, gridColumn: "1 / -1", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", padding: "10px 14px" }}>
        <div className="ed-seg" role="group" aria-label="Perangkat tinjau">
          {seg("desktop", "Desktop")}
          {seg("tablet", "Tablet")}
          {seg("phone", "Ponsel")}
          {seg("all", "Semua")}
        </div>
        {view === "tablet" || view === "phone" ? (
          <button type="button" className="ed-btn" onClick={() => setRotated((r) => !r)}>⟳ Putar</button>
        ) : null}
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
        {pending > 0 ? (
          <span className="ed-help" style={{ margin: 0 }}>
            {pending} perubahan belum disimpan tidak tampil di Tinjau. Simpan di mode Edit, lalu buka Tinjau lagi.
          </span>
        ) : (
          <span className="ed-help" style={{ margin: 0 }}>
            Situs bisa diklik di sini (menu, tombol, tautan). Formulir tidak benar-benar terkirim.
          </span>
        )}
      </div>

      <div ref={canvasRef} style={{ flex: 1, minHeight: 0, overflow: "auto", padding: PAD, background: "rgba(0,0,0,.25)" }}>
        <div style={{ display: "flex", gap: GAP, alignItems: "flex-start", width: "max-content", margin: "0 auto" }}>
          {items.map((kind, i) => {
            const d = DEV[kind];
            const { w, h, ow, oh } = dims[i];
            const isDesktop = kind === "desktop";
            return (
              <div key={`${kind}-${reloadKey}`} style={{ width: ow * scale }}>
                <div style={{ height: LABEL, fontSize: 12, opacity: 0.75, whiteSpace: "nowrap" }}>
                  {d.label} · {w}×{h}
                </div>
                <div style={{ width: ow * scale, height: oh * scale }}>
                  <div
                    style={{
                      width: ow,
                      height: oh,
                      transform: `scale(${scale})`,
                      transformOrigin: "0 0",
                      boxSizing: "border-box",
                      padding: d.bezel,
                      background: isDesktop ? "#16181c" : "#0b0b0c",
                      borderRadius: isDesktop ? 12 : kind === "tablet" ? 28 : 44,
                      boxShadow: isDesktop ? "0 0 0 1px #3a3a40" : "0 0 0 2px #2c2c31, 0 20px 50px rgba(0,0,0,.5)",
                      overflow: "hidden",
                    }}
                  >
                    {isDesktop ? (
                      <div style={{ height: CHROME, display: "flex", alignItems: "center", gap: 6, padding: "0 12px", boxSizing: "border-box" }}>
                        <i style={{ width: 10, height: 10, borderRadius: 5, background: "#ff5f57" }} />
                        <i style={{ width: 10, height: 10, borderRadius: 5, background: "#febc2e" }} />
                        <i style={{ width: 10, height: 10, borderRadius: 5, background: "#28c840" }} />
                        <span style={{ marginLeft: 14, fontSize: 12, opacity: 0.6 }}>muhammadaslambik.github.io</span>
                      </div>
                    ) : null}
                    <div style={{ width: w, height: h, overflow: "hidden", borderRadius: isDesktop ? 0 : kind === "tablet" ? 14 : 32 }}>
                      <iframe
                        ref={(el) => {
                          if (el) frames.current.set(kind, el);
                          else frames.current.delete(kind);
                        }}
                        src={src}
                        title={`Tinjau ${d.label}`}
                        style={{ width: w, height: h, border: 0, display: "block", background: "#0a0d10" }}
                        onLoad={(e) => {
                          postTo(e.currentTarget, { type: "mode", editing: false });
                          postTo(e.currentTarget, { type: "lang", lang: langRef.current });
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
