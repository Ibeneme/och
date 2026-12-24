"use client";

import { useCmsSection } from "@/src/context/CmsContext";
import content from "@/src/locales/about-us/leadership.json";

export default function JourneyPhilosophySection() {
  const { data: t, sectionKey } = useCmsSection("about-us/leadership", "leadership", content);

  const MILESTONES = [
    {
      year: "2003",
      kicker: t.milestone1Kicker,
      kickerRest: t.milestone1KickerRest,
      body: t.milestone1Body,
      footer: t.milestone1Footer,
    },
    {
      year: "2010",
      kicker: t.milestone2Kicker,
      kickerRest: t.milestone2KickerRest,
      body: t.milestone2Body,
      footer: t.milestone2Footer,
    },
    {
      year: "2026",
      kicker: t.milestone3Kicker,
      kickerRest: t.milestone3KickerRest,
      body: t.milestone3Body,
      footer: t.milestone3Footer,
    },
  ];

  const PRINCIPLES = [
    { title: t.phil1Title, desc: t.phil1Desc },
    { title: t.phil2Title, desc: t.phil2Desc },
  ];

  return (
    <div data-cms-section={sectionKey}>
      <section id="journey" className="sec sec-sky">
        <div className="wrap">
          <h2>{t.journeyTitle}</h2>
          <ol className="years">
            {MILESTONES.map((m) => (
              <li key={m.year}>
                <span>{m.year}</span>
                <div>
                  <h3>
                    {m.kicker} {m.kickerRest}
                  </h3>
                  <p>{m.body}</p>
                  <p>
                    <b>{m.footer}</b>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="philosophy" className="sec">
        <div className="wrap">
          <h2>{t.philTitle}</h2>
          <div className="cols-2">
            {PRINCIPLES.map((p, i) => (
              <div key={i} className="panel">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
