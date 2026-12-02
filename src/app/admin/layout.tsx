import "../globals.css";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <div className="min-h-screen bg-neutral-950 text-neutral-100">{children}</div>
      </body>
    </html>
  );
}