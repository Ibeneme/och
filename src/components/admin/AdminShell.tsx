"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Palette,
  Globe,
  Users,
  ClipboardList,
  KeyRound,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Shield,
} from "lucide-react";

export interface AdminUserInfo {
  id: string;
  email: string;
  name: string;
  role: "super_admin" | "admin" | "editor";
}

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/pages", label: "Pages & Sections", icon: FileText, exact: false },
  { href: "/admin/forms", label: "Forms & Embeds", icon: ClipboardList, exact: false },
  { href: "/admin/theme", label: "Theme & Colors", icon: Palette, exact: false },
  { href: "/admin/languages", label: "Languages", icon: Globe, exact: false },
  { href: "/admin/users", label: "Admin Users", icon: Users, exact: false },
  { href: "/admin/security", label: "Password & Security", icon: KeyRound, exact: false },
];

export default function AdminShell({
  admin,
  title,
  subtitle,
  actions,
  fullWidth = false,
  progressBar,
  children,
}: {
  admin: AdminUserInfo;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  fullWidth?: boolean;
  progressBar?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-[#07162C] text-white">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E4B95A]">
            One Community
          </span>
          <div className="text-base font-bold tracking-tight text-white">
            CMS Studio
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white lg:hidden"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
        {NAV_ITEMS.map(({ href, label, icon: Icon, exact }) => {
          const active = isActive(href, exact);
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-[#E4B95A] text-[#07162C] font-bold"
                  : "text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={17} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4 space-y-3">
        <Link
          href="/"
          target="_blank"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white/90 hover:border-[#E4B95A] hover:text-[#E4B95A] transition-colors"
        >
          View Live Site <ExternalLink size={13} />
        </Link>

        <div className="rounded-xl bg-white/5 p-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E4B95A]/20 text-xs font-bold text-[#E4B95A]">
              {admin.name.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white">
                {admin.name}
              </p>
              <p className="truncate text-[11px] text-white/55">{admin.email}</p>
            </div>
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2 pt-2 border-t border-white/10">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E4B95A]">
              <Shield size={10} /> {admin.role.replace("_", " ")}
            </span>
            <button
              type="button"
              disabled={loggingOut}
              onClick={handleLogout}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/70 hover:text-red-300 cursor-pointer"
            >
              <LogOut size={12} /> {loggingOut ? "..." : "Logout"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative z-10 w-64 max-w-[80vw]">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col lg:pl-64 min-w-0">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur px-4 sm:px-8 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              >
                <Menu size={18} />
              </button>
              <div className="min-w-0">
                <h1 className="truncate text-lg sm:text-xl font-bold text-slate-900">
                  {title}
                </h1>
                {subtitle && (
                  <p className="truncate text-xs sm:text-sm text-slate-500">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>
            {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
          </div>
          {progressBar}
        </header>

        <main
          className={`flex-1 w-full mx-auto ${
            fullWidth ? "max-w-none p-4 sm:p-5" : "max-w-7xl p-4 sm:p-8"
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
