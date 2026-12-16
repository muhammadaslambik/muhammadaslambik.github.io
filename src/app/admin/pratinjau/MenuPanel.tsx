"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { listMenuItems, saveMenuEdits, type MenuEdit } from "../actions-site";

type MenuName = "header" | "footer";

// Edit menu navigasi dari panel pratinjau: ubah, tambah, hapus, urutkan, gaya, dan submenu.
export default function MenuPanel({ onSaved }: { onSaved: (message: string) => void }) {
  const [menu, setMenu] = useState<MenuName>("header");
  return (
    <>
      <div className="ed-seg" role="group" aria-label="Pilih menu" style={{ marginBottom: 6 }}>
        <button type="button" className={menu === "header" ? "is-on" : ""} onClick={() => setMenu("header")}>Header</button>
        <button type="button" className={menu === "footer" ? "is-on" : ""} onClick={() => setMenu("footer")}>Footer</button>
      </div>
      <MenuList key={menu} menu={menu} onSaved={onSaved} />
    </>
  );
}

function MenuList({ menu, onSaved }: { menu: MenuName; onSaved: (message: string) => void }) {
  const [items, setItems] = useState<MenuEdit[] | null>(null);
  const [orig, setOrig] = useState<MenuEdit[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const tempId = useRef(0);
  const isHeader = menu === "header";

  useEffect(() => {
    let live = true;
    listMenuItems(menu)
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
  }, [menu]);

  const patch = (id: number, p: Partial<MenuEdit>) =>
    setItems((list) => (list ? list.map((i) => (i.id === id ? { ...i, ...p } : i)) : list));

  const move = (index: number, dir: -1 | 1) =>
    setItems((list) => {
      if (!list) return list;
      const j = index + dir;
      if (j < 0 || j >= list.length) return list;
      const next = list.slice();
      [next[index], next[j]] = [next[j], next[index]];
      return next;
    });

  const add = () =>
    setItems((list) => [
      ...(list ?? []),
      { id: tempId.current--, labelEn: "", labelId: "", href: "#", visible: true, newTab: false, variant: "link", parentId: null },
    ]);

  const remove = (it: MenuEdit) => {
    if (it.id <= 0) setItems((list) => (list ? list.filter((i) => i.id !== it.id) : list));
    else patch(it.id, { del: !it.del });
  };

  const dirty = items !== null && JSON.stringify(items) !== JSON.stringify(orig);

  const save = () => {
    if (!items) return;
    start(async () => {
      const r = await saveMenuEdits(items, menu);
      if (!r.ok) {
        setError(r.message);
        return;
      }
      setError(null);
      const fresh = await listMenuItems(menu);
      setItems(fresh);
      setOrig(fresh);
      onSaved(r.message);
    });
  };

  if (error && !items) return <p className="ed-help">{error}</p>;
  if (!items) return <p className="ed-help">Memuat menu…</p>;

  return (
    <>
      {items.length === 0 ? <p className="ed-help">Belum ada item di menu {menu}.</p> : null}
      {items.map((it, index) => {
        const hasKids = items.some((o) => !o.del && o.parentId === it.id);
        return (
          <div
            key={it.id}
            style={{
              borderTop: "1px solid rgba(255,255,255,.1)",
              paddingTop: 10,
              marginTop: 10,
              opacity: it.del ? 0.45 : 1,
              marginLeft: it.parentId != null ? 14 : 0,
            }}
          >
            <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 6 }}>
              <strong style={{ flex: 1 }}>
                {it.id <= 0 ? "Item baru" : `Item ${index + 1}`}
                {it.parentId != null ? " (submenu)" : ""}
                {it.del ? " (akan dihapus)" : ""}
              </strong>
              <button type="button" className="ed-btn" onClick={() => move(index, -1)} disabled={index === 0} title="Naikkan">↑</button>
              <button type="button" className="ed-btn" onClick={() => move(index, 1)} disabled={index === items.length - 1} title="Turunkan">↓</button>
              <button type="button" className="ed-btn" onClick={() => remove(it)} title={it.del ? "Batalkan hapus" : "Hapus item"}>
                {it.del ? "Batal" : "Hapus"}
              </button>
            </div>
            {it.del ? null : (
              <>
                <label>
                  <span>Label (English)</span>
                  <input type="text" value={it.labelEn} onChange={(e) => patch(it.id, { labelEn: e.target.value })} />
                </label>
                <label>
                  <span>Label (Indonesia)</span>
                  <input
                    type="text"
                    value={it.labelId}
                    onChange={(e) => patch(it.id, { labelId: e.target.value })}
                    placeholder={it.id <= 0 ? "Kosongkan untuk diterjemahkan otomatis" : ""}
                  />
                </label>
                <label>
                  <span>Tautan</span>
                  <input type="text" value={it.href} onChange={(e) => patch(it.id, { href: e.target.value })} placeholder="#bagian atau https://…" />
                </label>
                {isHeader ? (
                  <>
                    <label>
                      <span>Gaya</span>
                      <select value={it.variant} onChange={(e) => patch(it.id, { variant: e.target.value })}>
                        <option value="link">Tautan biasa</option>
                        <option value="button">Tombol</option>
                        <option value="ghost">Tombol garis tepi</option>
                      </select>
                    </label>
                    <label>
                      <span>Submenu dari</span>
                      <select
                        value={it.parentId ?? ""}
                        disabled={hasKids}
                        onChange={(e) => patch(it.id, { parentId: e.target.value === "" ? null : Number(e.target.value) })}
                      >
                        <option value="">(tingkat atas)</option>
                        {items
                          .filter((o) => o.id > 0 && o.id !== it.id && o.parentId == null && !o.del)
                          .map((o) => (
                            <option key={o.id} value={o.id}>{o.labelEn || `Item ${o.id}`}</option>
                          ))}
                      </select>
                    </label>
                    {hasKids ? <p className="ed-help">Item ini punya submenu, jadi tidak bisa menjadi submenu.</p> : null}
                  </>
                ) : null}
                <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <input type="checkbox" checked={it.visible} onChange={(e) => patch(it.id, { visible: e.target.checked })} />
                  <span>Tampilkan</span>
                </label>
                <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <input type="checkbox" checked={it.newTab} onChange={(e) => patch(it.id, { newTab: e.target.checked })} />
                  <span>Buka di tab baru</span>
                </label>
              </>
            )}
          </div>
        );
      })}
      {isHeader ? <p className="ed-help">Item baru baru bisa dijadikan induk submenu setelah disimpan.</p> : null}
      <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
        <button type="button" className="ed-btn" onClick={add}>+ Tambah item</button>
        <button type="button" className="ed-btn ed-btn-gold" onClick={save} disabled={pending || !dirty}>
          {pending ? "Menyimpan…" : dirty ? "Simpan menu" : "Menu tersimpan"}
        </button>
      </div>
      {error ? <p className="ed-help" role="alert">{error}</p> : null}
    </>
  );
}
