// Pemeriksaan ringan untuk teks HTML inline yang diketik di admin.
// Admin adalah satu-satunya penulis, jadi tujuannya mencegah kecelakaan
// (tag tidak seimbang, skrip tertempel), bukan melawan penyerang.

export type Checked = { ok: true; value: string } | { ok: false; error: string };

export function cleanInline(input: string): Checked {
  let v = input.replace(/\r\n/g, "\n").trim();
  if (/<\s*\/?\s*script\b/i.test(v)) {
    return { ok: false, error: "Tag <script> tidak diizinkan." };
  }
  if (/\bjavascript\s*:/i.test(v)) {
    return { ok: false, error: "Tautan javascript: tidak diizinkan." };
  }
  v = v.replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*')/gi, "");
  const open = (v.match(/<span\b/gi) ?? []).length;
  const close = (v.match(/<\/span\s*>/gi) ?? []).length;
  if (open !== close) {
    return { ok: false, error: "Tag <span> tidak seimbang. Hapus atau lengkapi tag-nya." };
  }
  return { ok: true, value: v };
}

export function isSafeUrl(value: string): boolean {
  const v = value.trim();
  if (v === "") return true;
  if (/^(javascript|data|vbscript)\s*:/i.test(v)) return false;
  return /^(https?:\/\/|mailto:|tel:|#|\/|\.\.?\/|[\w-]+[\w./%?=&#-]*$)/i.test(v);
}

// Untuk blok <meta>/<link> tambahan di <head> (misalnya kode verifikasi Search Console).
export function cleanHeadExtra(input: string): Checked {
  const v = input.replace(/\r\n/g, "\n").trim();
  if (v === "") return { ok: true, value: "" };
  const tags = v.match(/<[^>]*>/g) ?? [];
  const rest = v.replace(/<[^>]*>/g, "").trim();
  if (rest !== "") return { ok: false, error: "Hanya tag <meta> dan <link> yang diizinkan." };
  for (const t of tags) {
    if (!/^<(meta|link)\b[^>]*>$/i.test(t)) {
      return { ok: false, error: "Hanya tag <meta> dan <link> yang diizinkan." };
    }
    if (/javascript\s*:/i.test(t)) return { ok: false, error: "Tautan javascript: tidak diizinkan." };
  }
  return { ok: true, value: v };
}
