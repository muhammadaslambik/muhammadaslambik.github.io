"use client";

import { useEffect, useState, useTransition } from "react";
import { listMenuItems, saveMenuEdits, type MenuEdit } from "../actions-site";

// Edit item menu navigasi header langsung dari panel pratinjau.
export default function MenuPanel({ onSaved }: { onSaved: (message: string) => void }) {
  const [items, setItems] = useState<MenuEdit[] | null>(null);
  const [orig, setOrig] = useState<MenuEdit[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  useEffect(() => {
    let live = true;
    listMenuItems("header")
      .then((r) => {
        if (!live) return;
        setItems(r);
        setOrig(r);
      })
      .catch(() => {
        if (live) setError("Gagal memuat menu.");
      });
    return () => {
      live = false;
    };
  }, []);

  const patch = (id: number, p: Partial<MenuEdit>) =>
    setItems((list) => (list ? list.map((i) => (i.id === id ? { ...i, ...p } : i)) : list));

  const dirty = items !== null && JSON.stringify(items) !== JSON.stringify(orig);

  const save = () => {
    if (!items) return;
    start(async () => {
      const r = await saveMenuEdits(items);
      if (!r.ok) {
        setError(r.message);
        return;
      }
      setError(null);
      const fresh = await listMenuItems("header");
      setItems(fresh);
      setOrig(fresh);
      onSaved(r.message);
    });
  };

  if (error && !items) return <p className="ed-help">{error}</p>;
  if (!items) return <p className="ed-help">Memuat menu…</p>;

  return (
    <>
      {items.map((it) => (
        <div key={it.id} style={{ borderTop: "1px solid rgba(255,255,255,.1)", paddingTop: 10, marginTop: 10 }}>
          <label>
            <span>Label (English)</span>
            <input type="text" value={it.labelEn} onChange={(e) => patch(it.id, { labelEn: e.target.value })} />
          </label>
          <label>
            <span>Label (Indonesia)</span>
            <input type="text" value={it.labelId} onChange={(e) => patch(it.id, { labelId: e.target.value })} />
          </label>
          <label>
            <span>Tautan</span>
            <input type="text" value={it.href} onChange={(e) => patch(it.id, { href: e.target.value })} placeholder="#bagian atau https://…" />
          </label>
          <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input type="checkbox" checked={it.visible} onChange={(e) => patch(it.id, { visible: e.target.checked })} />
            <span>Tampilkan</span>
          </label>
          <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input type="checkbox" checked={it.newTab} onChange={(e) => patch(it.id, { newTab: e.target.checked })} />
            <span>Buka di tab baru</span>
          </label>
        </div>
      ))}
      {error ? <p className="ed-help" role="alert">{error}</p> : null}
      <button type="button" className="ed-btn ed-btn-gold" onClick={save} disabled={pending || !dirty} style={{ marginTop: 10 }}>
        {pending ? "Menyimpan…" : dirty ? "Simpan menu" : "Menu tersimpan"}
      </button>
    </>
  );
}
