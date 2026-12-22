"use client";

import Link from "@/src/components/LocaleLink";
import {
  Activity,
  UserCheck,
  HeartPulse,
  ShieldCheck,
  BookOpen,
  Star,
  Phone,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";
import content from "@/src/locales/services/adults-with-disabilities.json";

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";
const heading =
  "ohh-serif font-light leading-tight tracking-tight text-[#07162C]";
const card = "rounded-3xl border border-[#07162C]/10 bg-white p-6 sm:p-8";

export default function AdultsWithDisabilitiesComp() {
  const { language } = useLanguage();
  const { data: t } = useCmsSection("services/adults-with-disabilities", "main", content);

  const serviceIcons = [
    Activity,
    UserCheck,
    HeartPulse,
    ShieldCheck,
    BookOpen,
    Activity,
  ];

  return (
    <main data-cms-section="services/adults-with-disabilities.main" className="min-h-screen bg-[#F4F4F2] pb-24 pt-14 text-[#07162C] sm:pt-20 lg:pb-28">
      {/* ===== Hero Section ===== */}
      <section className="px-4 sm:px-6 lg:px-8 py-12">
        <div className={wrap}>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#07162C]/10 bg-[#E9EAE5] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#07162C]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#996515] animate-pulse" />
                {t.badge}
              </span>

              <h1 className={`${heading} text-4xl sm:text-5xl lg:text-6xl`}>
                {t.titleMain}{" "}
                <span className="text-[#996515]">{t.titleHighlight}</span>
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[#07162C]/75 sm:text-base">
                {t.description}
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <a
                  href="tel:+19723251598,1"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#07162C] bg-[#07162C] px-7 py-3.5 text-sm font-semibold text-[#E4B95A] transition-colors hover:bg-[#0A2140]"
                >
                  <Phone size={16} />
                  <span>Call (972) 325-1598, ext. 1</span>
                </a>
                <Link
                  href="/request-care"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#07162C]/20 bg-white px-7 py-3.5 text-sm font-semibold text-[#07162C] transition-colors hover:border-[#07162C]"
                >
                  <span>{t.requestConsultation}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className={card}>
                <div className="relative mb-6 aspect-[2400/1792] max-h-64 w-full overflow-hidden rounded-2xl">
                  <img
                    src="/images/services/ot_b.svg"
                    alt="Adults with disabilities home care"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07162C]/70 via-transparent to-transparent" />
                </div>
                <div className="space-y-3">
                  <h3 className={`${heading} text-lg font-medium`}>
                    {t.cardTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#07162C]/75">
                    {t.cardDesc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Personal attendant services ===== */}
      <section className="py-12">
        <div className={wrap}>
          <div className={`${card} space-y-4`}>
            <h2 className={`${heading} text-2xl sm:text-3xl`}>
              {t.pasTitle}
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-[#07162C]/75 sm:text-base">
              {t.pasDesc}
            </p>
            <Link
              href="/services/personal-attendant-services"
              className="inline-block text-sm font-semibold text-[#996515] underline underline-offset-4 transition-colors hover:text-[#07162C]"
            >
              {t.pasLink}
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Overview Section ===== */}
      <section className="py-12">
        <div className={wrap}>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#996515]">
                {t.overviewTag}
              </span>
              <h2 className={`${heading} text-3xl sm:text-4xl`}>
                {t.overviewTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#07162C]/75 sm:text-base">
                {t.overviewDesc}
              </p>

              <div className="grid gap-3 sm:grid-cols-2 text-sm font-semibold text-[#07162C]">
                {t.features.map((item: string) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-[#07162C]/10 bg-white p-4"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#996515]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#07162C]/10 bg-white p-3">
                <img
                  src="/images/services/ot_c.svg"
                  alt="Care for adults with disabilities"
                  className="h-[380px] w-full rounded-2xl object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Scope of Services ===== */}
      <section className="py-12">
        <div className={wrap}>
          <div className="mb-12 max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#996515]">
              {t.servicesTag}
            </span>
            <h2 className={`${heading} text-3xl sm:text-4xl`}>
              {t.servicesTitle}
            </h2>
            <p className="text-sm text-[#07162C]/70 sm:text-base">
              {t.servicesDesc}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {t.servicesList.map(
              (item: { title: string; desc: string }, idx: number) => {
                const Icon = serviceIcons[idx];
                return (
                  <div key={item.title} className={card}>
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#07162C] text-[#E4B95A]">
                          <Icon size={26} strokeWidth={1.75} />
                        </div>
                        <h3 className={`${heading} mb-2 text-lg font-medium`}>
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm leading-relaxed text-[#07162C]/70">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              }
            )}

            <div className="relative overflow-hidden rounded-3xl bg-[#07162C] p-8 text-white sm:p-10 md:col-span-2 lg:col-span-3 flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-[#E4B95A]/10 blur-3xl pointer-events-none" />
              <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#E4B95A]">
                <Star size={26} />
              </div>
              <div className="relative z-10 flex-1">
                <h3
                  className={`${heading} text-xl font-medium text-white mb-2`}
                >
                  {t.bannerTitle}
                </h3>
                <p className="text-sm leading-relaxed text-white/75 max-w-3xl">
                  {t.bannerDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
          <CmsCustomSections pageSlug="services/adults-with-disabilities" />
    </main>
  );
}
