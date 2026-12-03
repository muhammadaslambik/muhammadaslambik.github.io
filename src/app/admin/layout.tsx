import "./admin.css";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { verifySession, SESSION_COOKIE } from "../../lib/auth";
import Shell from "../../components/admin/Shell";

export const metadata: Metadata = { title: "Admin · Muhammad Aslambik", robots: { index: false, follow: false } };

const themeScript = `try{var t=localStorage.getItem("adm-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="adm-body" suppressHydrationWarning>
        {session ? <Shell email={String(session.email ?? "")}>{children}</Shell> : children}
      </body>
    </html>
  );
}
