"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon, { type IconName } from "./Icon";

type NavItem = { href: string; label: string; icon: IconName; exact?: boolean };

const GROUPS: Array<{ title: string; items: NavItem[] }> = [
  {
    title: "Konten",
    items: [
      { href: "/admin", label: "Dashboard", icon: "dashboard", exact: true },
      { href: "/admin/projects", label: "Proyek", icon: "briefcase" },
      { href: "/admin/halaman", label: "Halaman & Teks", icon: "pages" },
      { href: "/admin/menu", label: "Menu & Navigasi", icon: "menu" },
      { href: "/admin/pratinjau", label: "Pratinjau & Editor", icon: "external" },
    ],
  },
  {
    title: "Situs",
    items: [
      { href: "/admin/pengaturan", label: "Pengaturan Situs", icon: "settings" },
      { href: "/admin/penerbitan", label: "Penerbitan", icon: "upload" },
    ],
  },
  {
    title: "Akun",
    items: [{ href: "/admin/akun", label: "Ganti Password", icon: "key" }],
  },
];

export default function Shell({ email, children }: { email: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const t = document.documentElement.getAttribute("data-theme");
    if (t === "light" || t === "dark") setTheme(t);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("adm-theme", next);
    } catch {
      // abaikan
    }
  };

  const toggleSide = () => {
    if (window.matchMedia("(min-width: 1024px)").matches) setCollapsed((c) => !c);
    else setOpen((o) => !o);
  };

  const isActive = (item: NavItem) =>
    item.exact ? pathname === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`);

  const initial = (email.trim()[0] ?? "A").toUpperCase();

  // Editor pratinjau memakai layar penuh dengan bilah atasnya sendiri
  if (pathname.startsWith("/admin/pratinjau")) return <>{children}</>;

  return (
    <div className={`adm-app${collapsed ? " is-collapsed" : ""}${open ? " is-open" : ""}`}>
      <aside className="adm-side">
        <div className="adm-brand">
          <span className="adm-logo">MA</span>
          <span className="adm-brand-text">
            <strong>Muhammad Aslambik</strong>
            <small>CMS</small>
          </span>
          <button type="button" className="adm-iconbtn adm-side-close" onClick={() => setOpen(false)} aria-label="Tutup menu">
            <Icon name="close" />
          </button>
        </div>

        <nav className="adm-nav">
          {GROUPS.map((g) => (
            <div key={g.title} className="adm-group">
              <p className="adm-group-title">{g.title}</p>
              {g.items.map((item) => (
                <Link key={item.href} href={item.href} className={`adm-link${isActive(item) ? " is-active" : ""}`}>
                  <Icon name={item.icon} />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          ))}
        </nav>

        <div className="adm-user">
          <span className="adm-avatar">{initial}</span>
          <span className="adm-user-text">
            <strong>Admin</strong>
            <small>{email}</small>
          </span>
          <form method="post" action="/api/admin/logout">
            <button type="submit" className="adm-iconbtn" aria-label="Keluar" title="Keluar">
              <Icon name="logout" />
            </button>
          </form>
        </div>
      </aside>

      <div className="adm-overlay" onClick={() => setOpen(false)} />

      <div className="adm-main">
        <header className="adm-top">
          <button type="button" className="adm-iconbtn" onClick={toggleSide} aria-label="Buka atau tutup menu">
            <Icon name="menu" />
          </button>
          <form action="/admin/projects" method="get" className="adm-search">
            <Icon name="search" size={16} />
            <input name="q" type="search" placeholder="Cari proyek…" aria-label="Cari proyek" />
          </form>
          <div className="adm-top-actions">
            <button type="button" className="adm-iconbtn" onClick={toggleTheme} aria-label="Ganti tema">
              <Icon name={theme === "dark" ? "sun" : "moon"} />
            </button>
            <a className="adm-pill-btn" href="https://muhammadaslambik.github.io" target="_blank" rel="noopener noreferrer">
              Lihat Situs <Icon name="external" size={14} />
            </a>
            <span className="adm-avatar adm-avatar-top">{initial}</span>
          </div>
        </header>
        <main className="adm-content">{children}</main>
      </div>
    </div>
  );
}
