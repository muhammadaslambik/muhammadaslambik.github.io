"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { verifySession, SESSION_COOKIE } from "@/lib/auth";
import { triggerRebuild } from "@/lib/publish";

async function requireAdmin() {
  const session = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/admin/login");
}

const text = z.string().trim().transform((v) => v || null);
const webUrl = z
  .string()
  .trim()
  .refine((v) => v === "" || /^https?:\/\//i.test(v), "harus diawali http:// atau https://")
  .transform((v) => v || null);
const imageUrl = z
  .string()
  .trim()
  .refine((v) => v === "" || /^(https?:\/\/|\/)/i.test(v), "harus diawali http://, https://, atau /")
  .transform((v) => v || null);

const projectSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "hanya huruf kecil, angka, dan tanda hubung"),
  title: z.string().trim().min(1, "wajib diisi"),
  taglineEn: z.string().trim().min(1, "wajib diisi"),
  taglineId: z.string().trim().min(1, "wajib diisi"),
  descriptionEn: text,
  descriptionId: text,
  impactEn: text,
  impactId: text,
  category: text,
  tags: z.string().transform((v) => v.split(",").map((t) => t.trim()).filter(Boolean)),
  thumbnailUrl: imageUrl,
  liveUrl: webUrl,
  repoUrl: webUrl,
  status: z.enum(["live", "in-progress"]),
  sortOrder: z.coerce.number().int(),
});

export async function saveProject(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id") || 0);
  const back = id ? `/admin/projects/${id}` : "/admin/projects/new";

  const parsed = projectSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const msg = `${issue.path.join(".") || "form"}: ${issue.message}`;
    redirect(`${back}?error=${encodeURIComponent(msg)}`);
  }

  const values = {
    ...parsed.data,
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
  };

  let failed = false;
  try {
    if (id) await db.update(projects).set(values).where(eq(projects.id, id));
    else await db.insert(projects).values(values);
  } catch {
    failed = true;
  }
  if (failed) {
    redirect(`${back}?error=${encodeURIComponent("Gagal menyimpan. Slug mungkin sudah dipakai.")}`);
  }

  revalidatePath("/");
  await triggerRebuild();
  revalidatePath("/admin");
  redirect("/admin");
}

export async function deleteProject(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (Number.isInteger(id) && id > 0) {
    await db.delete(projects).where(eq(projects.id, id));
  }
  revalidatePath("/");
  await triggerRebuild();
  revalidatePath("/admin");
  redirect("/admin");
}