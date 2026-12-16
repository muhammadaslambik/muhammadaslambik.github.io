import type { projects } from "./db/schema";

export type ProjectRow = typeof projects.$inferSelect;

export type Slot = {
  section: string;
  kind: "t" | "a";
  ord: number;
  en: string | null;
  id: string | null;
  hint: string;
};

export type SectionInfo = { id: string; label: string };

export type MenuDefault = {
  labelEn: string;
  labelId: string;
  href: string;
  attrs: string;
  newTab: boolean;
};

export type PageTemplate = {
  id: string;
  label: string;
  out: string;
  htmlAttrs: string;
  bodyAttrs: string;
  head: string;
  body: string;
  rootAssets: boolean;
  sections: SectionInfo[];
  slots: Record<string, Slot>;
  menus: Record<string, MenuDefault[]>;
};

export type ContentValue = { valueEn: string | null; valueId: string | null };

export type MenuRow = {
  id?: number;
  parentId?: number | null;
  variant?: string;
  labelEn: string;
  labelId: string;
  href: string;
  attrs: string;
  newTab: boolean;
};

export type SettingsMap = Record<string, { en: string | null; id: string | null }>;

export type SiteData = {
  content: Record<string, ContentValue>;
  menus: Record<string, MenuRow[]>;
  settings: SettingsMap;
  projects: ProjectRow[];
};
