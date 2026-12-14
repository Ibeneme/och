import { redirect } from "next/navigation";
import Link from "next/link";
import {
  FileText,
  Palette,
  Globe,
  Users,
  Database,
  Mail,
  ArrowRight,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { getAdminSession } from "@/src/lib/auth/session";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { ensureSeeded } from "@/src/lib/db/seed";
import { AdminUser } from "@/src/lib/db/models/AdminUser";
import { CmsPage } from "@/src/lib/db/models/CmsPage";
import { Language } from "@/src/lib/db/models/Language";
import { ThemeConfig } from "@/src/lib/db/models/ThemeConfig";
import { verifyZohoTransporter } from "@/src/lib/mail/zoho";
import AdminShell from "@/src/components/admin/AdminShell";

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  await ensureSeeded();
  await connectToDatabase();

  const [pagesCount, publishedCount, langsCount, enabledLangsCount, adminsCount, themeDoc, smtp] =
    await Promise.all([
      CmsPage.countDocuments(),
      CmsPage.countDocuments({ status: "published" }),
      Language.countDocuments(),
      Language.countDocuments({ enabled: true }),
      AdminUser.countDocuments({ status: { $ne: "revoked" } }),
      ThemeConfig.findOne({ key: "default" }).lean(),
      verifyZohoTransporter(),
    ]);

  const stats = [
    {
      label: "CMS Pages",
      value: `${publishedCount} / ${pagesCount}`,
      sub: "Published website pages",
      href: "/admin/pages",
      icon: FileText,
    },
    {
      label: "Active Languages",
      value: `${enabledLangsCount} / ${langsCount}`,
      sub: "Live in public language switcher",
      href: "/admin/languages",
      icon: Globe,
    },
    {
      label: "Theme Tokens",
      value: "Light & Dark",
      sub: `${themeDoc?.pageOverrides?.length || 0} custom page/section overrides`,
      href: "/admin/theme",
      icon: Palette,
    },
    {
      label: "Admin Team",
      value: String(adminsCount),
      sub: "Active CMS owners & admins",
      href: "/admin/users",
      icon: Users,
    },
  ];

  return (
    <AdminShell
      admin={{
        id: session.sub,
        email: session.email,
        name: session.name,
        role: session.role,
      }}
      title="Admin Dashboard"
      subtitle="Manage pages, sections, multi-language copy, light & dark colors, and team access."
    >
      {/* Top KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, sub, href, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#07162C] hover:shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {label}
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#07162C] text-[#E4B95A]">
                <Icon size={17} />
              </div>
            </div>
            <div className="mt-3 text-2xl font-bold text-slate-900">{value}</div>
            <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
              <span>{sub}</span>
              <ArrowRight
                size={14}
                className="text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#07162C]"
              />
            </div>
          </Link>
        ))}
      </div>

      {/* System Health + Quick Actions */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <h2 className="text-base font-bold text-slate-900">System Health</h2>
          <p className="mt-1 text-xs text-slate-500">
            Live connectivity checks for content storage and email delivery.
          </p>

          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <Database size={18} className="text-[#07162C]" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">Content Database</p>
                  <p className="text-xs text-slate-500">Live Storage & Sync Active</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700">
                <CheckCircle2 size={13} /> Connected
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-[#07162C]" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">Zoho Mail SMTP</p>
                  <p className="text-xs text-slate-500">
                    {smtp.host}:{smtp.port} ({smtp.user})
                  </p>
                </div>
              </div>
              {smtp.ok ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700">
                  <CheckCircle2 size={13} /> Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-1 text-xs font-bold text-red-700">
                  <XCircle size={13} /> Error
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <h2 className="text-base font-bold text-slate-900">Quick Shortcuts</h2>
          <p className="mt-1 text-xs text-slate-500">
            Jump straight into editing the most common parts of the live website.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              {
                href: "/admin/pages/home",
                title: "Edit Home Page",
                desc: "Hero, Insurance Ticker, Services, Trust, Contact — reorder or add sections",
              },
              {
                href: "/admin/pages/global-navbar",
                title: "Edit Navigation Bar",
                desc: "Top banner, menus, labels & CTAs across all languages",
              },
              {
                href: "/admin/pages/global-footer",
                title: "Edit Global Footer",
                desc: "Footer banner, columns, links, and licensing text",
              },
              {
                href: "/admin/theme",
                title: "Light & Dark Theme Editor",
                desc: "Customize backgrounds, text, accents, borders, and page overrides",
              },
              {
                href: "/admin/forms",
                title: "Forms & Embed URLs",
                desc: "Update Request Care, Patient Referrals, CNA Application & Map embed URLs",
              },
              {
                href: "/admin/languages",
                title: "Multi-Language Switcher",
                desc: "Manage English and Español translations across the live site",
              },
              {
                href: "/admin/users",
                title: "Manage Administrators",
                desc: "Add or remove owners & admins with branded email invite",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col justify-between rounded-xl border border-slate-200 p-4 transition hover:border-[#07162C] hover:bg-slate-50"
              >
                <div>
                  <p className="text-sm font-bold text-slate-900">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.desc}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#07162C]">
                  Open <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
