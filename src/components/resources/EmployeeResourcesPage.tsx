"use client";

import {
  AlertTriangle,
  Briefcase,
  ChevronDown,
  ClipboardList,
  Download,
  HeartPulse,
  Lock,
  Pill,
  Scale,
  ShieldAlert,
} from "lucide-react";
import { Button, PageHero, Points } from "@/src/components/ui";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";
import content from "@/src/locales/resources/employee-resources.json";

export default function EmployeeResourcesPage() {
  const { language } = useLanguage();
  const { data: t, sectionKey } = useCmsSection("employee-resources", "main", content);
  // Spanish for the lines listed in the edits (item 65); other lines stay as they are.
  const es = (en: string, spanish: string) => (language === "es" ? spanish : en);

  const escalationMatrix = [
    {
      label: es("Life-threatening emergency", "Emergencia que pone en peligro la vida"),
      desc: es(
        "Call 911 immediately for severe life-threatening medical emergencies.",
        "Llame al 911 de inmediato ante emergencias médicas graves que pongan en peligro la vida."
      ),
      action: "Dial 911",
      actionHref: "tel:911",
    },
    {
      label: es("Urgent clinical need", "Necesidad clínica urgente"),
      desc: es(
        "Use the 24/7 on-call clinical extension for immediate client needs.",
        "Llame a la ext. 2, disponible las 24 horas, para necesidades inmediatas del cliente."
      ),
      action: "(972) 325-1598, ext. 2",
      actionHref: "tel:+19723251598,2",
    },
    {
      label: "Routine incidents",
      desc: "Submit official logs through standard agency reporting workflows.",
      action:
        language === "es"
          ? "Llame a la oficina: (972) 325-1598, ext. 2"
          : "Call the office: (972) 325-1598, ext. 2",
      actionHref: "tel:+19723251598,2",
    },
    {
      label: "HR & payroll",
      desc: es(
        "Contact the administrative desk during standard operating hours.",
        "Comuníquese con la oficina administrativa durante el horario regular."
      ),
      action: "Mon–Fri, 9 AM–5 PM",
    },
    {
      label: "Compliance",
      desc: "Report ethics, safety, or confidentiality concerns directly.",
      action: (
        <>
          Blessing Obieze · hr@onechh.com ·{" "}
          <a
            href="tel:+19723251598,4"
          >
            (972) 325-1598, ext. 4
          </a>
        </>
      ),
    },
  ];

  const incidentTypes = [
    {
      icon: HeartPulse,
      title: "Client incidents",
      desc: es(
        "Report sudden clinical changes, falls, or unexpected adverse events immediately to clinical supervision.",
        "Informe de inmediato a la supervisión clínica sobre cambios clínicos repentinos, caídas o eventos adversos inesperados."
      ),
    },
    {
      icon: Briefcase,
      title: "Employee injuries",
      desc: es(
        "Report workplace injuries sustained on duty directly to HR and management immediately for proper documentation.",
        "Informe de inmediato a RR. HH. y a la gerencia cualquier lesión sufrida en el trabajo para documentarla correctamente."
      ),
    },
    {
      icon: ShieldAlert,
      title: "Safety hazards",
      desc: es(
        "Identify and report environmental risks in client homes or workplaces threatening staff or client well-being.",
        "Identifique e informe los riesgos en los hogares de los clientes o en el lugar de trabajo que amenacen el bienestar del personal o del cliente."
      ),
    },
    {
      icon: ClipboardList,
      title: "Missed visits",
      desc: es(
        "Document and report any unfulfilled or missed visits immediately to ensure unbroken continuity of care.",
        "Documente e informe de inmediato cualquier visita no realizada para mantener la continuidad de la atención."
      ),
    },
    {
      icon: Pill,
      title: "Medication flags",
      desc: es(
        "Report discrepancies, missed doses, or adverse reactions involving medications instantly to clinical leadership.",
        "Informe de inmediato al liderazgo clínico cualquier discrepancia, dosis omitida o reacción adversa a medicamentos."
      ),
    },
    {
      icon: AlertTriangle,
      title: "Abuse & neglect",
      desc: `${es(
        "Suspected abuse, exploitation, or neglect must be reported instantly to state authorities and agency compliance.",
        "La sospecha de abuso, explotación o negligencia debe informarse de inmediato a las autoridades estatales y al área de cumplimiento de la agencia."
      )} ${t.abuseDanger}`,
    },
    {
      icon: Lock,
      title: "Privacy & HIPAA",
      desc: "Report potential privacy breaches, unauthorized disclosures, or data vulnerabilities without delay.",
    },
    {
      icon: Scale,
      title: "Ethics & billing",
      desc: "Voice concerns regarding billing precision, regulatory standards, or unethical practices securely.",
    },
  ];

  const quickNav = [
    { href: "#handbook", label: "Employee Handbook" },
    { href: "#reporting", label: "Reporting Protocols" },
    {
      href: "#support",
      label: es("HR & Payroll Support", "Apoyo de RR. HH. y nómina"),
    },
  ];

  return (
    <div data-cms-section={sectionKey}>
      <PageHero title={`${t.titleMain} ${t.titleHighlight}`} lead={t.description}>
        <nav aria-label="Quick links">
          <ul className="need need-3 mt-7!">
            {quickNav.map((m) => (
              <li key={m.href}>
                <a href={m.href}>
                  <span>{m.label}</span>
                  <ChevronDown size={24} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <h2>{t.matrixHeading}</h2>
          <ul className="contacts">
            {escalationMatrix.map((item) => (
              <li key={item.label}>
                <div>
                  <h3>{item.label}</h3>
                  <p>{item.desc}</p>
                </div>
                <p>
                  <b>
                    {item.actionHref ? (
                      <a href={item.actionHref}>{item.action}</a>
                    ) : (
                      item.action
                    )}
                  </b>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="handbook" className="sec">
        <div className="wrap split">
          <div>
            <h2>{t.handbookTitle}</h2>
            <p className="lead">{t.handbookDesc}</p>
            <p className="mt-5">
              {t.effDate}: <b>{t.effVal}</b>
              <br />
              {t.statusLabel}: <b>{t.statusVal}</b>
            </p>
            <div className="acts">
              <a
                href="/download/employee-handbook.pdf"
                download="Employee Handbook and Policy Manual (Rev. 1.0, effective 10/01/2026).pdf"
                className="btn btn-blue"
              >
                <Download size={22} aria-hidden />
                <span>{t.downloadPdf}</span>
              </a>
            </div>
          </div>
          <div className="panel panel-gold">
            <h3>{t.ackNoticeTitle}</h3>
            <p>{t.ackNoticeDesc}</p>
            <p>{t.directInquiries}</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div id="support" className="panel scroll-mt-40">
            <h2 className="text-[1.875rem]">{t.hrTitle}</h2>
            <p>{t.hrDesc}</p>
            <h3 className="mt-6">{t.hrPayrollTitle}</h3>
            <p>
              <a href="tel:+19723251598,4">
                <b className="text-inherit">{t.hrPayrollPhone}</b>
              </a>
            </p>
            <p>{t.hrPayrollEmail}</p>
            <p>{t.hrPayrollHours}</p>
          </div>
          <div className="panel">
            <h2 className="text-[1.875rem]">{t.evvTitle}</h2>
            <p>{t.evvDesc}</p>
            <div className="acts">
              <Button href="/employee-resources/evv">
                {language === "es" ? "Ver la guía completa de EVV" : "View the full EVV guide"}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="reporting" className="sec">
        <div className="wrap">
          <h2>{t.safetyTitle}</h2>
          <p className="lead">{t.safetyDesc}</p>
          <Points columns={2} items={incidentTypes} />
          <p className="note mt-10">
            <b>{t.reportSameDay}</b>
          </p>
          <h3 className="mt-12">{t.emergencyRefTitle}</h3>
          <ul className="tiles tiles-3 mt-5">
            <li>
              <h4>{t.medEmerg}</h4>
              <p>{t.medEmergText}</p>
            </li>
            <li>
              <h4>{t.urgentClin}</h4>
              <p>{t.urgentClinText}</p>
            </li>
            <li>
              <h4>{t.routineMatters}</h4>
              <p>{t.routineMattersText}</p>
            </li>
          </ul>
        </div>
      </section>

      <CmsCustomSections pageSlug="employee-resources" />
    </div>
  );
}
