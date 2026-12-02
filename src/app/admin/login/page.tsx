export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 p-6 text-neutral-100">
      <form
        method="post"
        action="/api/admin/login"
        className="w-full max-w-sm space-y-4 rounded-xl border border-neutral-800 bg-neutral-900 p-6"
      >
        <h1 className="text-xl font-semibold">Admin login</h1>
        {error && <p className="text-sm text-red-400">Email atau password salah.</p>}
        <input
          name="email"
          type="email"
          required
          placeholder="Email"
          autoComplete="username"
          className="w-full rounded-md border border-neutral-700 bg-neutral-950 px-3 py-2"
        />
        <input
          name="password"
          type="password"
          required
          placeholder="Password"
          autoComplete="current-password"
          className="w-full rounded-md border border-neutral-700 bg-neutral-950 px-3 py-2"
        />
        <button className="w-full rounded-md bg-teal-400 px-3 py-2 font-medium text-neutral-950">
          Masuk
        </button>
      </form>
    </main>
  );
}