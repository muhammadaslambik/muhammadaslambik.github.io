import { getCloudflareContext } from "@opennextjs/cloudflare";

export type Lang = "en" | "id";

type AiBinding = { run: (model: string, input: Record<string, unknown>) => Promise<unknown> };

const MODEL = "@cf/meta/m2m100-1.2b";

async function translateChunk(ai: AiBinding, text: string, from: Lang, to: Lang): Promise<string> {
  if (!/[\p{L}\p{N}]/u.test(text)) return text; // tanda baca/spasi saja
  const lead = text.match(/^\s*/)?.[0] ?? "";
  const tail = text.match(/\s*$/)?.[0] ?? "";
  const out = (await ai.run(MODEL, { text: text.trim(), source_lang: from, target_lang: to })) as {
    translated_text?: string;
  };
  const t = out?.translated_text;
  if (!t || typeof t !== "string") throw new Error("empty translation");
  return lead + t.trim() + tail;
}

/**
 * Terjemahkan teks (boleh berisi tag inline seperti <b>, <br>).
 * Tag dibiarkan utuh; hanya teks di antaranya yang diterjemahkan.
 * Mengembalikan null bila binding AI tidak tersedia atau gagal (pemanggil tetap menyimpan teks aslinya).
 */
export async function translateText(text: string, from: Lang, to: Lang): Promise<string | null> {
  if (!text.trim()) return "";
  try {
    const { env } = getCloudflareContext();
    const ai = (env as unknown as { AI?: AiBinding }).AI;
    if (!ai) return null;
    const parts = text.split(/(<[^>]+>)/);
    const done = await Promise.all(
      parts.map((p) => (p.startsWith("<") && p.endsWith(">") ? Promise.resolve(p) : translateChunk(ai, p, from, to))),
    );
    return done.join("");
  } catch {
    return null;
  }
}
