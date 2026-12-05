"use client";

import { useEffect, useState, useTransition } from "react";
import { getTranslationLock, setTranslationLock } from "./actions-site";

// Tombol "Kunci terjemahan" untuk satu isian teks (slotKey = kunci di site_content).
// Tanpa `initial`, status kunci dimuat dari server saat tombol tampil.
export default function LockToggle({
  slotKey,
  initial,
  className,
}: {
  slotKey: string;
  initial?: boolean;
  className?: string;
}) {
  const [locked, setLocked] = useState<boolean | null>(initial ?? null);
  const [pending, start] = useTransition();

  useEffect(() => {
    if (initial !== undefined) return;
    let live = true;
    getTranslationLock(slotKey)
      .then((v) => {
        if (live) setLocked(v);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [slotKey, initial]);

  const style = className
    ? undefined
    : { cursor: "pointer", font: "inherit", fontSize: 12, padding: "4px 10px", borderRadius: 6, border: "1px solid currentColor", background: "transparent", color: "inherit" };

  return (
    <button
      type="button"
      className={className}
      style={style}
      disabled={pending || locked === null}
      title={locked ? "Terjemahan dikunci: tidak ditimpa otomatis" : "Terjemahan otomatis aktif"}
      onClick={() =>
        start(async () => {
          const r = await setTranslationLock(slotKey, !locked);
          if (r.ok) setLocked(r.locked);
        })
      }
    >
      {locked === null ? "Memeriksa kunci…" : locked ? "🔒 Terjemahan dikunci" : "🔓 Kunci terjemahan"}
    </button>
  );
}
