// Memicu workflow "Deploy Pages" agar situs statis di github.io diperbarui.
// Kegagalan di sini tidak boleh membatalkan penyimpanan di admin.
export async function triggerRebuild() {
  const token = process.env.GITHUB_DISPATCH_TOKEN;
  if (!token) return;
  try {
    const res = await fetch(
      "https://api.github.com/repos/muhammadaslambik/muhammadaslambik.github.io/actions/workflows/pages.yml/dispatches",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          "User-Agent": "portfolio-cms",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ref: "main" }),
        signal: AbortSignal.timeout(5000),
      },
    );
    console.log("rebuild-status", res.status);
  } catch {
    console.error("rebuild-trigger-failed");
  }
}