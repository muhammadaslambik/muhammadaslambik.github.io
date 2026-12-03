export type PagesRun = {
  id: number;
  status: string;
  conclusion: string | null;
  event: string;
  createdAt: string;
  url: string;
};

// Daftar run terbaru workflow "Deploy Pages". Gagal diam-diam (mengembalikan null).
export async function latestPagesRuns(limit = 5): Promise<PagesRun[] | null> {
  const token = process.env.GITHUB_DISPATCH_TOKEN;
  if (!token) return null;
  try {
    const res = await fetch(
      `https://api.github.com/repos/muhammadaslambik/muhammadaslambik.github.io/actions/workflows/pages.yml/runs?per_page=${limit}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          "User-Agent": "portfolio-cms",
        },
        signal: AbortSignal.timeout(5000),
        cache: "no-store",
      },
    );
    if (!res.ok) return null;
    const json = (await res.json()) as {
      workflow_runs?: Array<{
        id: number;
        status: string;
        conclusion: string | null;
        event: string;
        created_at: string;
        html_url: string;
      }>;
    };
    return (json.workflow_runs ?? []).map((r) => ({
      id: r.id,
      status: r.status,
      conclusion: r.conclusion,
      event: r.event,
      createdAt: r.created_at,
      url: r.html_url,
    }));
  } catch {
    return null;
  }
}

export function runLabel(r: PagesRun): { text: string; tone: "ok" | "bad" | "wait" } {
  if (r.status !== "completed") return { text: r.status === "queued" ? "Antre" : "Berjalan", tone: "wait" };
  if (r.conclusion === "success") return { text: "Berhasil", tone: "ok" };
  return { text: "Gagal", tone: "bad" };
}

export function eventLabel(event: string): string {
  if (event === "workflow_dispatch") return "Dari admin / manual";
  if (event === "schedule") return "Terjadwal harian";
  if (event === "push") return "Push ke main";
  return event;
}
