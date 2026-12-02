import Link from "next/link";
import { asc } from "drizzle-orm";
import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const rows = await db.select().from(projects).orderBy(asc(projects.sortOrder));
  return (
    <main className="mx-auto max-w-4xl p-6 text-neutral-100">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Proyek</h1>
        <div className="flex gap-3">
          <Link
            href="/admin/projects/new"
            className="rounded-md bg-teal-400 px-3 py-1.5 text-sm font-medium text-neutral-950"
          >
            + Proyek baru
          </Link>
          <form method="post" action="/api/admin/logout">
            <button className="rounded-md border border-neutral-700 px-3 py-1.5 text-sm">Keluar</button>
          </form>
        </div>
      </div>
      <ul className="divide-y divide-neutral-800 rounded-xl border border-neutral-800">
        {rows.map((p) => (
          <li key={p.id}>
            <Link
              href={`/admin/projects/${p.id}`}
              className="flex items-center justify-between p-4 hover:bg-neutral-900"
            >
              <div>
                <p className="font-medium">{p.title}</p>
                <p className="text-sm text-neutral-400">{p.slug}</p>
              </div>
              <span className="text-sm text-neutral-400">
                {p.published ? "Terbit" : "Draf"}
                {p.featured ? " · Unggulan" : ""}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}