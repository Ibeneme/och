"use client";

import Link from "@/src/components/LocaleLink";
import Image from "next/image";
import {
  ArrowRight,
  Users,
  ShieldCheck,
  HeartHandshake,
  Bell,
} from "lucide-react";
import { useCmsSection } from "@/src/context/CmsContext";

interface PathwayItem {
  title: string;
  desc: string;
  badge?: string;
  image: string;
  footerText: string;
  href: string;
  actionType?: "button" | "text" | "cta";
  isDark?: boolean;
}

const ICONS = [Users, ShieldCheck, HeartHandshake, Bell];

const defaultPathways = {
  en: {
    eyebrow: "Who We Serve",
    heading: "Compassionate care tailored for every stage of life",
    description:
      "Professional, nurse-guided support delivered right to your doorstep. Explore our dedicated care pathways designed to preserve independence, dignity, and peace of mind.",
    pathways: [
      {
        title: "Seniors",
        desc: "Supporting safety, independence, recovery, and quality of life at home through specialized assistance and personalized care routines.",
        badge: "",
        image: "/images/home_e.jpg",
        footerText: "Request consultation",
        href: "/request-care",
        actionType: "button",
        isDark: false,
      },
      {
        title: "Veterans",
        desc: "Respectful care and direct links to official VA resources for veterans and eligible families seeking dependable home assistance.",
        badge: "Trusted",
        image: "/images/home_b.jpg",
        footerText: "Official VA Resource Integration",
        href: "/services/veteran-care",
        actionType: "text",
        isDark: false,
      },
      {
        title: "Adults with Disabilities",
        desc: "Person-centered support that promotes dignity, everyday independence, and tailored assistance structured around unique personal needs.",
        badge: "Personalized",
        image: "/images/home_c.jpg",
        footerText: "Customized Daily Support",
        href: "/services/personal-attendant-services",
        actionType: "text",
        isDark: false,
      },
      {
        title: "Pediatric Service",
        desc: "In-home respite and attendant care for children with medical needs or disabilities. We accept STAR Kids, STAR, and CHIP, as well as private pay.",
        badge: "",
        image: "/images/paediatric-care.jpg",
        footerText: "Explore Pediatric Services",
        href: "/services/pediatric-services",
        actionType: "cta",
        isDark: true,
      },
    ] as PathwayItem[],
  },
  es: {
    eyebrow: "A Quién Servimos",
    heading: "Cuidado compasivo adaptado a cada etapa de la vida",
    description:
      "Apoyo profesional guiado por enfermeras entregado directamente en su puerta. Explore nuestros caminos de atención dedicados a preservar la independencia, la dignidad y la tranquilidad.",
    pathways: [
      {
        title: "Adultos Mayores",
        desc: "Apoyando la seguridad, independencia, recuperación y calidad de vida en el hogar a través de asistencia especializada y rutinas personalizadas.",
        badge: "",
        image: "/images/home_e.jpg",
        footerText: "Solicitar consulta",
        href: "/request-care",
        actionType: "button",
        isDark: false,
      },
      {
        title: "Veteranos",
        desc: "Cuidado respetuoso y enlaces directos a recursos oficiales de VA para veteranos y familias elegibles que buscan asistencia confiable en el hogar.",
        badge: "De Confianza",
        image: "/images/home_b.jpg",
        footerText: "Integración de Recursos Oficiales de VA",
        href: "/services/veteran-care",
        actionType: "text",
        isDark: false,
      },
      {
        title: "Adultos con Discapacidades",
        desc: "Apoyo centrado en la persona que promueve la dignidad, la independencia diaria y asistencia personalizada estructurada según necesidades únicas.",
        badge: "Personalizado",
        image: "/images/home_c.jpg",
        footerText: "Apoyo Diario Personalizado",
        href: "/services/personal-attendant-services",
        actionType: "text",
        isDark: false,
      },
      {
        title: "Servicio Pediátrico",
        desc: "Cuidado de relevo y asistencia en el hogar para niños con necesidades médicas o discapacidades. Aceptamos STAR Kids, STAR y CHIP, además de pago privado.",
        badge: "",
        image: "/images/paediatric-care.jpg",
        footerText: "Explorar Servicios Pediátricos",
        href: "/services/pediatric-services",
        actionType: "cta",
        isDark: true,
      },
    ] as PathwayItem[],
  },
};

export default function ServicesLandingPage() {
  const { data: t, visible, sectionKey } = useCmsSection(
    "home",
    "care-pathways",
    defaultPathways
  );

  if (!visible) return null;

  const pathways: PathwayItem[] = Array.isArray(t.pathways) ? t.pathways : [];

  return (
    <section
      data-cms-section={sectionKey}
      className="min-h-screen bg-[#051122] px-4 pb-24 pt-24 text-white sm:pt-32 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#E4B95A]">
                <span className="h-2 w-2 rounded-full bg-[#E4B95A] animate-pulse" />
                {t.eyebrow}
              </span>
              <h2 className="ohh-serif text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t.heading}
                <span className="text-[#E4B95A]">.</span>
              </h2>
              <p className="text-base font-medium leading-relaxed text-white/70 sm:text-lg">
                {t.description}
              </p>
              <div className="hidden h-px w-16 bg-white/15 lg:block" />
              <div className="hidden flex-col gap-3 lg:flex">
                {pathways.map((pathway, idx) => (
                  <a
                    key={`${pathway.title}-${idx}`}
                    href={`#pathway-${idx}`}
                    className="flex items-center gap-3 text-sm font-bold text-white/60 transition-colors hover:text-[#E4B95A]"
                  >
                    <span className="font-mono text-xs text-[#E4B95A]/70">
                      0{idx + 1}
                    </span>
                    {pathway.title}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-6 sm:grid-cols-2">
              {pathways.map((pathway, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                return (
                  <div
                    key={`${pathway.title}-${idx}`}
                    id={`pathway-${idx}`}
                    className={`group relative flex scroll-mt-28 flex-col justify-between rounded-3xl border p-8 transition-all duration-300 ${
                      pathway.isDark
                        ? "border-white/20 bg-[#07162C]"
                        : "border-white/15 bg-white/5"
                    }`}
                  >
                    <div className="mb-8 flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E4B95A]/15 text-[#E4B95A]">
                        <Icon className="h-7 w-7" strokeWidth={1.75} />
                      </div>
                      {pathway.badge ? (
                        <span className="rounded-full bg-[#E4B95A] px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wider text-[#07162C]">
                          {pathway.badge}
                        </span>
                      ) : (
                        <span className="font-mono text-xs font-bold uppercase tracking-widest text-white/40">
                          0{idx + 1}
                        </span>
                      )}
                    </div>

                    <div className="space-y-6">
                      {pathway.image && (
                        <div className="relative h-44 w-full overflow-hidden rounded-2xl">
                          <Image
                            src={pathway.image}
                            alt={pathway.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#07162C]/70 via-transparent to-transparent" />
                        </div>
                      )}

                      <div>
                        <h3 className="ohh-serif mb-3 text-2xl font-medium tracking-tight text-white">
                          {pathway.title}
                        </h3>
                        <p className="text-sm font-medium leading-relaxed text-white/75">
                          {pathway.desc}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 pt-8">
                      {pathway.actionType === "button" ? (
                        <Link
                          href={pathway.href || "/request-care"}
                          className="group/link inline-flex w-full items-center justify-between text-sm font-bold text-white transition-colors hover:text-[#E4B95A]"
                        >
                          <span>{pathway.footerText}</span>
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E4B95A] text-[#07162C] transition-transform duration-300 group-hover/link:translate-x-1">
                            <ArrowRight className="h-4 w-4" />
                          </div>
                        </Link>
                      ) : pathway.actionType === "cta" ? (
                        <Link
                          href={pathway.href || "/services/pediatric-services"}
                          className="block w-full rounded-full border border-[#E4B95A] bg-[#E4B95A] px-6 py-3.5 text-center text-sm font-bold text-[#07162C] transition-all hover:bg-[#EDC878]"
                        >
                          {pathway.footerText}
                        </Link>
                      ) : (
                        <Link
                          href={pathway.href || "/request-care"}
                          className="inline-flex w-full items-center justify-between text-xs font-black uppercase tracking-widest text-[#E4B95A] hover:underline"
                        >
                          <span>{pathway.footerText}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
