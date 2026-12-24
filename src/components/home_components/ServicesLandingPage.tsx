"use client";

import { Photo, SmartLink } from "@/src/components/ui";
import { useCmsSection } from "@/src/context/CmsContext";

interface PathwayItem {
  title: string;
  desc: string;
  image: string;
  footerText: string;
  href: string;
}

const defaultPathways = {
  en: {
    heading: "Compassionate care tailored for every stage of life",
    description:
      "Professional, nurse-guided support delivered right to your doorstep. Explore our dedicated care pathways designed to preserve independence, dignity, and peace of mind.",
    pathways: [
      {
        title: "Seniors",
        desc: "Supporting safety, independence, recovery, and quality of life at home through specialized assistance and personalized care routines.",
        image: "/images/home_e.jpg",
        footerText: "Learn more",
        href: "/who-we-serve#support-0",
      },
      {
        title: "Veterans",
        desc: "Respectful in-home care for veterans and eligible family members, coordinated with VA Community Care.",
        image: "/images/home_b.jpg",
        footerText: "Learn more",
        href: "/services/veteran-care",
      },
      {
        title: "Adults with Disabilities",
        desc: "Person-centered support that promotes dignity, everyday independence, and tailored assistance structured around unique personal needs.",
        image: "/images/home_c.jpg",
        footerText: "Learn more",
        href: "/services/personal-attendant-services",
      },
      {
        title: "Pediatric Services",
        desc: "In-home respite and attendant care for children with medical needs or disabilities. We accept STAR Kids, STAR, and CHIP, as well as private pay.",
        image: "/images/paediatric-care.jpg",
        footerText: "Learn more",
        href: "/services/pediatric-services",
      },
    ] as PathwayItem[],
  },
  es: {
    heading: "Cuidado compasivo adaptado a cada etapa de la vida",
    description:
      "Apoyo profesional guiado por enfermeras entregado directamente en su puerta. Explore nuestros caminos de atención dedicados a preservar la independencia, la dignidad y la tranquilidad.",
    pathways: [
      {
        title: "Adultos Mayores",
        desc: "Apoyando la seguridad, independencia, recuperación y calidad de vida en el hogar a través de asistencia especializada y rutinas personalizadas.",
        image: "/images/home_e.jpg",
        footerText: "Más información",
        href: "/who-we-serve#support-0",
      },
      {
        title: "Veteranos",
        desc: "Atención respetuosa en el hogar para veteranos y familiares elegibles, coordinada con VA Community Care.",
        image: "/images/home_b.jpg",
        footerText: "Más información",
        href: "/services/veteran-care",
      },
      {
        title: "Adultos con Discapacidades",
        desc: "Apoyo centrado en la persona que promueve la dignidad, la independencia diaria y asistencia personalizada estructurada según necesidades únicas.",
        image: "/images/home_c.jpg",
        footerText: "Más información",
        href: "/services/personal-attendant-services",
      },
      {
        title: "Servicios Pediátricos",
        desc: "Cuidado de relevo y asistencia en el hogar para niños con necesidades médicas o discapacidades. Aceptamos STAR Kids, STAR y CHIP, además de pago privado.",
        image: "/images/paediatric-care.jpg",
        footerText: "Más información",
        href: "/services/pediatric-services",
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
    <section data-cms-section={sectionKey} className="pt-10 pb-14 md:pb-20">
      <div className="wrap">
        <h2>{t.heading}</h2>
        <p className="lead">{t.description}</p>
        <ul className="cards">
          {pathways.map((p, i) => (
            <li key={`${p.title}-${i}`} id={`pathway-${i}`}>
              <SmartLink href={p.href || "/request-care"}>
                {p.image && <Photo src={p.image} />}
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <span className="more">
                  {p.footerText}
                  <span className="sr-only">: {p.title}</span>
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
