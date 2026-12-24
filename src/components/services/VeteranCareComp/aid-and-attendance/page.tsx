"use client";

import { Award, HeartHandshake, Users, Wallet } from "lucide-react";
import { Band, Button, CallButton, PageHero, Points } from "@/src/components/ui";
import { useCmsSection } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";
import content from "@/src/locales/services/aid-and-attendance.json";

const SLUG = "services/veteran-care/aid-and-attendance";

export default function AidAndAttendancePage() {
  const { data: t, sectionKey } = useCmsSection(SLUG, "main", content);

  const freeHelp = [
    { href: "https://www.tvc.texas.gov/", label: t.tvLabel, desc: t.tvDesc },
    {
      href: "https://www.tvc.texas.gov/wp-content/uploads/2024/04/2024-VCSO-Directory-1.pdf",
      label: t.cvsoLabel,
      desc: t.cvsoDesc,
    },
    {
      href: "https://www.va.gov/get-help-from-accredited-representative/",
      label: t.vaRepLabel,
      desc: t.vaRepDesc,
    },
    { href: "tel:8008271000", label: t.vaDirectLabel, desc: t.vaDirectDesc },
  ];

  return (
    <div data-cms-section={sectionKey}>
      <PageHero
        title={`${t.titleMain} ${t.titleHighlight}`}
        lead={t.description}
        image="/images/home_b.jpg"
        cardTitle={t.cardTitle}
        cardText={
          <>
            {t.cardDesc}
            <b className="mt-2 block">{t.netWorthNote}</b>
          </>
        }
      >
        <div className="acts">
          <Button href="/request-care" kind="sun">
            {t.requestCare}
          </Button>
          <CallButton>{t.callBtn}</CallButton>
        </div>
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <h2>{t.overviewTitle}</h2>
          <p className="lead">{t.overviewDesc}</p>
        </div>
      </section>

      <section className="sec sec-sky">
        <div className="wrap">
          <h2>{t.qualifyTitle}</h2>
          <p className="lead">{t.qualifyDesc}</p>
          <Points
            items={[
              { icon: Award, title: t.militaryTitle, desc: t.militaryDesc },
              { icon: HeartHandshake, title: t.needTitle, desc: t.needDesc },
              { icon: Wallet, title: t.incomeTitle, desc: t.incomeDesc },
              { icon: Users, title: t.spouseTitle, desc: t.spouseDesc },
            ]}
          />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>{t.currentRatesTitle}</h2>
          <p className="lead">{t.currentRatesText}</p>
          <div className="acts">
            <Button href="https://www.va.gov/pension/veterans-pension-rates/" kind="line">
              {t.currentRatesVeteransLink}
            </Button>
            <Button href="https://www.va.gov/pension/survivors-pension-rates/" kind="line">
              {t.currentRatesSurvivorsLink}
            </Button>
          </div>
          <p className="mt-6">{t.currentRatesNote}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <h2>{t.applyTitle}</h2>
            <p className="lead">{t.applyDesc}</p>
          </div>
          <div className="panel">
            <h3>{t.freeHelpTitle}</h3>
            <ul className="mt-4 space-y-4">
              {freeHelp.map((h) => (
                <li key={h.href}>
                  <a
                    href={h.href}
                    {...(h.href.startsWith("http") && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    <b className="text-inherit">{h.label}</b>
                  </a>{" "}
                  — {h.desc}
                </li>
              ))}
            </ul>
            <p className="mt-5!">
              <b>{t.agencyStance}</b>
            </p>
          </div>
        </div>
      </section>

      <Band title={t.alreadyTitle} text={t.alreadyDesc}>
        <CallButton kind="blue">{t.callBtn}</CallButton>
        <Button href="/request-care" kind="line">
          {t.requestCareBtn}
        </Button>
      </Band>

      <section className="py-12">
        <div className="wrap">
          <h2 className="text-[1.375rem] tracking-normal">{t.disclaimerHeading}</h2>
          <p className="small mt-2 max-w-[56rem]">{t.disclaimerText}</p>
        </div>
      </section>

      <CmsCustomSections pageSlug={SLUG} />
    </div>
  );
}
