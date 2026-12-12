import type { Metadata } from "next";
import localFont from "next/font/local";
import "../globals.css";

export const dynamic = "force-dynamic";

const parkinsans = localFont({
  src: [
    {
      path: "../../public/assets/fonts/parkinsans/Parkinsans-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/parkinsans/Parkinsans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/parkinsans/Parkinsans-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/parkinsans/Parkinsans-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/parkinsans/Parkinsans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/parkinsans/Parkinsans-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-parkinsans",
});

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
    <html lang="en" className={`${parkinsans.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-50 text-slate-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
