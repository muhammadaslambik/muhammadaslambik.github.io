import { changePassword } from "../actions-site";
import { Flash, PageHead } from "../../../components/admin/ui";

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const { ok, error } = await searchParams;
  return (
    <>
      <PageHead title="Ganti Password" sub="Gunakan password unik minimal 12 karakter." />
      <Flash ok={ok} error={error} />
      <form action={changePassword} className="adm-card adm-form" style={{ maxWidth: 480 }}>
        <label className="adm-field">
          <span>Password saat ini</span>
          <input className="adm-input" type="password" name="current" required autoComplete="current-password" />
        </label>
        <label className="adm-field">
          <span>Password baru</span>
          <input className="adm-input" type="password" name="next" required minLength={12} autoComplete="new-password" />
        </label>
        <label className="adm-field">
          <span>Ulangi password baru</span>
          <input className="adm-input" type="password" name="again" required minLength={12} autoComplete="new-password" />
        </label>
        <div>
          <button className="adm-btn adm-btn-gold" type="submit">Simpan password</button>
        </div>
      </form>
    </>
  );
}
