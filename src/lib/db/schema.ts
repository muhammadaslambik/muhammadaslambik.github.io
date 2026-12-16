import { pgTable, serial, text, boolean, integer, timestamp } from "drizzle-orm/pg-core";

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  taglineEn: text("tagline_en").notNull(),
  taglineId: text("tagline_id").notNull(),
  descriptionEn: text("description_en"),
  descriptionId: text("description_id"),
  impactEn: text("impact_en"),
  impactId: text("impact_id"),
  category: text("category"),
  tags: text("tags").array().notNull().default([]),
  thumbnailUrl: text("thumbnail_url"),
  liveUrl: text("live_url"),
  repoUrl: text("repo_url"),
  status: text("status").notNull().default("live"),
  featured: boolean("featured").notNull().default(false),
  published: boolean("published").notNull().default(true),
  translationLocked: boolean("translation_locked").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const skills = pgTable("skills", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category"),
  logoUrl: text("logo_url"),
  sortOrder: integer("sort_order").notNull().default(0),
  published: boolean("published").notNull().default(true),
});

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  titleEn: text("title_en").notNull(),
  titleId: text("title_id").notNull(),
  descriptionEn: text("description_en"),
  descriptionId: text("description_id"),
  sortOrder: integer("sort_order").notNull().default(0),
  published: boolean("published").notNull().default(true),
});

export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  valueEn: text("value_en"),
  valueId: text("value_id"),
});

export const admins = pgTable("admins", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Teks dan tautan halaman publik (satu baris per "slot" hasil ekstraksi template)
export const siteContent = pgTable("site_content", {
  key: text("key").primaryKey(),
  page: text("page").notNull(),
  section: text("section").notNull(),
  kind: text("kind").notNull(),
  ord: integer("ord").notNull().default(0),
  valueEn: text("value_en"),
  valueId: text("value_id"),
  hint: text("hint").notNull().default(""),
  translationLocked: boolean("translation_locked").notNull().default(false),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Menu navigasi yang bisa ditambah, dihapus, dan diurutkan
export const menuItems = pgTable("menu_items", {
  id: serial("id").primaryKey(),
  menu: text("menu").notNull(),
  labelEn: text("label_en").notNull(),
  labelId: text("label_id").notNull(),
  href: text("href").notNull(),
  attrs: text("attrs").notNull().default(""),
  newTab: boolean("new_tab").notNull().default(false),
  visible: boolean("visible").notNull().default(true),
  variant: text("variant").notNull().default("link"),
  parentId: integer("parent_id"),
  sortOrder: integer("sort_order").notNull().default(0),
});
