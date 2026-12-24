"use client";

import { Button, CallButton, Checks, PageHero } from "@/src/components/ui";
import { useCmsSection } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";
import content from "@/src/locales/services/pediatric-services.json";
import { withLinks } from "@/src/components/legal/LegalDocument";

export default function PediatricServicesComp() {
  const { data: t, sectionKey } = useCmsSection(
    "services/pediatric-services",
    "main",
    content
  );
  const payment = [
    { title: t.starkidsTitle, desc: t.starkidsDesc },
    { title: t.starchipTitle, desc: t.starchipDesc },
    { title: t.privateTitle, desc: t.privateDesc },
  ];

  return (
    <div data-cms-section={sectionKey}>
      <PageHero
        title={`${t.titleMain} ${t.titleHighlight}`}
        lead={t.description}
        image="/images/paediatric-care.jpg"
      >
        <div className="acts">
          <Button href="/request-care" kind="sun">
            {t.contactBtn}
          </Button>
          <CallButton>{t.callUs}</CallButton>
        </div>
      </PageHero>

      <section className="pt-12">
        <div className="wrap">
          <h2 className="text-[1.625rem] tracking-normal">{t.sidebarTitle}</h2>
          <p>{t.sidebarDesc}</p>
          <ul className="chips">
            {["STAR Kids", "STAR", "CHIP", t.hhscLicensed].map((b) => (
              <li key={b}>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <h2>{t.respiteTitle}</h2>
            <p className="lead">{t.respiteDesc}</p>
            <p className="mt-4">{t.respiteSubDesc}</p>
          </div>
          <div className="panel">
            <h2 className="text-[1.875rem]">{t.supportTitle}</h2>
            <Checks items={t.supportItems} />
          </div>
        </div>
      </section>

      <section className="sec sec-pale">
        <div className="wrap">
          <h2>{t.paymentTitle}</h2>
          <div className="cols-3">
            {payment.map((p) => (
              <div key={p.title} className="panel">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2 className="max-w-[46rem]">{t.familyPaidTitle}</h2>
          <p className="lead">{withLinks(t.familyPaidDesc)}</p>
        </div>
      </section>

      <CmsCustomSections pageSlug="services/pediatric-services" />
    </div>
  );
}
