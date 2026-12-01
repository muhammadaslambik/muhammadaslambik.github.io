import { db } from "../src/lib/db";
import { admins, projects } from "../src/lib/db/schema";
import { hashPassword } from "../src/lib/auth";

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || password.length < 12) {
    throw new Error("Isi ADMIN_EMAIL dan ADMIN_PASSWORD (minimal 12 karakter) dulu.");
  }

  const passwordHash = await hashPassword(password);
  await db
    .insert(admins)
    .values({ email, passwordHash })
    .onConflictDoUpdate({ target: admins.email, set: { passwordHash } });

  // Proyek yang URL-nya belum diisi masuk sebagai draf (published: false).
  // onConflictDoNothing: seed ulang tidak menimpa hasil edit di admin.
  await db
    .insert(projects)
    .values([
      {
        slug: "memorisejarah",
        title: "Memori Sejarah",
        taglineEn: "Indonesian history publication with a custom-built CMS",
        taglineId: "Situs artikel sejarah berbahasa Indonesia dengan CMS buatan sendiri",
        descriptionEn:
          "Public site with featured articles, categories and share buttons, plus an admin CMS with a rich-text editor (TipTap), draft/published status, and custom authentication (PBKDF2 + JWT).",
        descriptionId:
          "Situs publik dengan artikel unggulan, kategori, dan tombol bagikan, serta CMS admin dengan editor teks kaya (TipTap), status draf/terbit, dan autentikasi buatan sendiri (PBKDF2 + JWT).",
        impactEn: "Runs entirely on free tiers: Cloudflare Workers and Neon Postgres.",
        impactId: "Berjalan sepenuhnya di paket gratis: Cloudflare Workers dan Neon Postgres.",
        category: "Web App",
        tags: ["Next.js 15", "React 19", "Tailwind CSS", "Drizzle ORM", "Neon", "TipTap", "Cloudflare Workers"],
        liveUrl: "https://memorisejarah.eu.org",
        repoUrl: "https://github.com/muhammadaslambik/memorisejarah",
        featured: true,
        published: true,
        sortOrder: 1,
      },
      ...[
        ["mab-music", "MAB Music", 2],
        ["mab-pdf", "MAB PDF", 3],
        ["mab-player", "MAB Player", 4],
        ["mab-file", "MAB File", 5],
        ["pandawamebel", "Pandawa Mebel", 6],
      ].map(([slug, title, sortOrder]) => ({
        slug: slug as string,
        title: title as string,
        taglineEn: "Details coming soon",
        taglineId: "Detail segera hadir",
        status: "in-progress",
        published: false,
        sortOrder: sortOrder as number,
      })),
    ])
    .onConflictDoNothing({ target: projects.slug });

  console.log("Seed selesai.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
