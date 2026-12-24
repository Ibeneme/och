import type { Metadata } from "next";
import "../globals.css";
import { siteFont } from "@/src/styles/font";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin CMS | One Community Home Health",
  description: "WordPress-style CMS, Theme Editor, Multi-Language & Admin Dashboard",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${siteFont.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-50 text-slate-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
