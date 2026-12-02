import type { Metadata } from "next";
import { meta } from "@/legacy/meta";

export const metadata: Metadata = { title: meta.title, description: meta.description, robots: { index: false, follow: false } };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
        />
        <link rel="stylesheet" href="/css/styles.css" />
      </head>
      <body className={meta.bodyClass || undefined} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}