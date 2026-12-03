import { redirect } from "next/navigation";
import { getSession } from "../../../lib/session";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await getSession()) redirect("/admin");
  const { error } = await searchParams;
  return (
    <main className="adm-login">
      <form method="post" action="/api/admin/login" className="adm-login-card adm-form">
        <div className="adm-brand">
          <span className="adm-logo">MA</span>
          <span className="adm-brand-text">
            <strong>Muhammad Aslambik</strong>
            <small>CMS</small>
          </span>
        </div>
        <div>
          <h1>Masuk</h1>
          <p className="adm-sub">Kelola isi portofolio Anda.</p>
        </div>
        {error ? <p className="adm-flash adm-flash-bad" role="alert">Email atau password salah.</p> : null}
        <label className="adm-field">
          <span>Email</span>
          <input className="adm-input" name="email" type="email" required autoComplete="username" />
        </label>
        <label className="adm-field">
          <span>Password</span>
          <input className="adm-input" name="password" type="password" required autoComplete="current-password" />
        </label>
        <button className="adm-btn adm-btn-gold" type="submit">Masuk</button>
      </form>
    </main>
  );
}
