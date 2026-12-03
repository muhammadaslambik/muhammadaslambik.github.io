import { publishNow } from "../actions-site";
import { eventLabel, latestPagesRuns, runLabel } from "../../../lib/github";
import { PageHead, Pill } from "../../../components/admin/ui";
import Icon from "../../../components/admin/Icon";

export const dynamic = "force-dynamic";

function resultMessage(r: string | undefined): { text: string; bad: boolean } | null {
  if (!r) return null;
  if (r === "204") return { text: "Permintaan penerbitan terkirim. Situs diperbarui dalam 1–3 menit (cache GitHub Pages bisa menambah beberapa menit).", bad: false };
  if (r === "none") return { text: "Token GitHub belum terpasang atau permintaan gagal. Periksa secret GITHUB_DISPATCH_TOKEN di Cloudflare.", bad: true };
  return { text: `GitHub menolak permintaan (kode ${r}). Periksa izin token: Actions → Read and write.`, bad: true };
}

export default async function PublishPage({
  searchParams,
}: {
  searchParams: Promise<{ r?: string }>;
}) {
  const { r } = await searchParams;
  const msg = resultMessage(r);
  const runs = await latestPagesRuns(6);

  return (
    <>
      <PageHead
        title="Penerbitan"
        sub="Situs publik (github.io) adalah hasil build statis. Setiap simpan di admin memicu penerbitan otomatis; di sini Anda bisa memicunya manual."
      />
      {msg ? (
        <p className={`adm-flash ${msg.bad ? "adm-flash-bad" : "adm-flash-ok"}`} role="status">{msg.text}</p>
      ) : null}

      <div className="adm-grid adm-grid-2">
        <section className="adm-card">
          <div className="adm-card-head">
            <h2>Riwayat penerbitan</h2>
            <a href="https://github.com/muhammadaslambik/muhammadaslambik.github.io/actions" target="_blank" rel="noopener noreferrer">Buka di GitHub →</a>
          </div>
          {runs === null ? (
            <p className="adm-empty">Status tidak dapat dimuat (token belum terpasang atau GitHub tidak merespons).</p>
          ) : runs.length === 0 ? (
            <p className="adm-empty">Belum ada riwayat.</p>
          ) : (
            <ul className="adm-list">
              {runs.map((run) => {
                const l = runLabel(run);
                return (
                  <li key={run.id}>
                    <a className="adm-row" href={run.url} target="_blank" rel="noopener noreferrer">
                      <span>
                        <span className="adm-row-title">{eventLabel(run.event)}</span>
                        <br />
                        <span className="adm-row-sub">
                          {new Date(run.createdAt).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })} WIB
                        </span>
                      </span>
                      <Pill tone={l.tone}>{l.text}</Pill>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="adm-card">
          <h2>Aksi</h2>
          <div className="adm-quick">
            <form action={publishNow}>
              <button className="adm-btn adm-btn-gold" type="submit" style={{ width: "100%" }}>
                <Icon name="upload" size={16} /> Terbitkan sekarang
              </button>
            </form>
            <a href="/admin/pratinjau" target="_blank" rel="noopener noreferrer">
              <Icon name="eye" /> Pratinjau data terbaru
            </a>
            <a href="https://muhammadaslambik.github.io" target="_blank" rel="noopener noreferrer">
              <Icon name="external" /> Buka situs publik
            </a>
          </div>
          <p className="adm-hint" style={{ marginTop: 14 }}>
            Pratinjau memakai data yang sama dengan build berikutnya, jadi hasilnya langsung terlihat tanpa menunggu penerbitan.
          </p>
        </section>
      </div>
    </>
  );
}
