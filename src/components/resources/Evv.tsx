"use client";

import type { ReactNode } from "react";
import { ExternalLink, AlertTriangle, ArrowDown } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import { useCmsSection } from "@/src/context/CmsContext";
import { CmsCustomSections } from "@/src/components/cms/DynamicSectionRenderer";
import { siteConfig } from "@/src/constants/siteConfig";

/* Restyled to match Request Care layout:
   soft gray canvas #F4F4F2, pill badges with number chips, large light headings,
   rounded bento cards, flat style with 1px borders. */

const PHONE = siteConfig.contact.phone;

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";
const heading =
  "ohh-serif font-light leading-tight tracking-tight text-[#07162C]";
const cardWhite = "rounded-3xl border border-[#07162C]/10 bg-white p-6 sm:p-10";
const focusGold =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4B95A]";

function Pill({ n, label }: { n?: string | number; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#07162C]/10 bg-[#E9EAE5] py-1.5 pl-1.5 pr-4 text-xs font-medium text-[#07162C]">
      {n !== undefined ? (
        <span
          aria-hidden
          className="flex h-6 w-6 items-center justify-center rounded-full bg-[#07162C] text-[10px] font-semibold text-[#E4B95A]"
        >
          {n}
        </span>
      ) : (
        <span
          aria-hidden
          className="ml-2.5 h-1.5 w-1.5 rounded-full bg-[#996515]"
        />
      )}
      {label}
    </span>
  );
}

const Steps = ({ items }: { items: string[] }) => (
  <ol className="mt-5 space-y-4">
    {items.map((s, i) => (
      <li key={i} className="flex min-w-0 items-start gap-4">
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#07162C] font-mono text-[10px] font-semibold text-[#E4B95A]">
          {String(i + 1).padStart(2, "0")}
        </span>
        <span className="min-w-0 break-words text-sm text-[#07162C]/80 leading-relaxed sm:text-base">
          {s}
        </span>
      </li>
    ))}
  </ol>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="mt-3 list-disc space-y-2 pl-6 marker:text-[#996515]">
    {items.map((s, i) => (
      <li
        key={i}
        className="min-w-0 break-words pl-1 text-sm text-[#07162C]/80 leading-relaxed sm:text-base"
      >
        {s}
      </li>
    ))}
  </ul>
);

const Method = ({
  id,
  tag,
  title,
  children,
}: {
  id: string;
  tag: string;
  title: string;
  children: ReactNode;
}) => (
  <section id={id} className={`scroll-mt-24 space-y-8 ${cardWhite}`}>
    <header className="border-b border-[#07162C]/10 pb-6">
      <Pill label={tag} />
      <h2 className={`${heading} mt-4 text-2xl sm:text-3xl`}>{title}</h2>
    </header>
    {children}
  </section>
);

const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="ohh-serif text-lg font-medium text-[#07162C] sm:text-xl">
    {children}
  </h3>
);

export default function EmployeeEVVHelpPage() {
  const { language } = useLanguage();

  const defaultEvvCopy = {
    en: {
      badge: "EVV Clock-In Help",
      title: "EVV Clock-In & Clock-Out Help",
      subtitle:
        "Every visit has to be clocked in and out through EVV. If it isn't recorded, the visit may not be paid. There are three ways to clock in and out. Use the one your coordinator set up for your case.",
      btnMobile: "Mobile App",
      btnFob: "FOB Device",
      btnPhone: "Call in by Phone",
      urgentBanner: "Having trouble right now? Call the office at ",
      urgentTime:
        "Monday–Friday 9:00 a.m.–5:00 p.m. Do not leave the visit unrecorded — call us.",
      afterHours: "After hours, call ext. 2.",
      method1Tag: "Method 1",
      method1Title: "HHAeXchange+ mobile app",
      m1InTitle: "To clock in",
      m1InSteps: [
        "Open the HHAeXchange+ app and log in.",
        "Tap Today's Schedule.",
        "Tap the visit you are starting.",
        "On the Clock In/Out tab, tap Clock In.",
        "Choose your verification method — GPS if you are at the member's home, or Security Token if you are using a FOB device.",
        "Check the time that appears under Clock In. Green means it worked. Red means it did not — try again, and call the office if it stays red.",
      ],
      m1OutTitle: "To clock out",
      m1OutSteps: [
        "Open the visit again and tap Clock Out.",
        "Go through the duties list. Tap the checkmark for each duty you completed and the X for any the member refused. If you mark a duty refused, choose a reason.",
        "If the member's plan requires a signature, hand them the device to sign. If they cannot sign, tap Skip and choose a reason — the Save button stays gray until you pick one.",
        "Tap Save. You will see a confirmation, then tap OK.",
      ],
      goodToKnowTitle: "Good to know",
      goodToKnowItems: [
        "No signal at the member's home? Clock in and out normally. The app holds the visit and sends it once your phone is back in coverage.",
        "Serving two members in the same home? You still enter duties separately for each member.",
        "Visit happening away from the member's home? If your coordinator has enabled it, tap the icon at the bottom left and check Community Visit before clocking in.",
      ],
      method2Tag: "Method 2",
      method2Title: "FOB device (alternative device)",
      fobDesc:
        "The FOB is the small device kept at the member's home. It has two numbers you will need:",
      fobItem1:
        "Device ID — the six-digit number printed on the front of the device.",
      fobItem2:
        "Passcode — the eight-digit number in the little window. It changes every 30 seconds.",
      fobStartTitle: "At the start of the visit",
      fobStartSteps: [
        "Turn on the FOB and read the eight-digit passcode.",
        "Write it down — this is your clock-in code.",
      ],
      fobEndTitle: "At the end of the visit",
      fobEndSteps: [
        "Turn on the FOB again and read the new eight-digit passcode.",
        "Write it down — this is your clock-out code.",
      ],
      fobSubmitTitle: "Submit the codes by phone",
      fobSubmitSteps: [
        "Call the EVV phone number your coordinator gave you (or call the office at (972) 325-1598, ext. 4).",
        "Press 3 for FOB device.",
        "Press 3 again for FOB clock in or clock out.",
        "Enter your Time & Attendance PIN.",
        "Enter the six-digit Device ID.",
        "Enter the eight-digit clock-in passcode and clock-out passcode when prompted.",
        "Enter your duties one at a time and dial 000 to finish.",
      ],
      fobMattersTitle: "Two things that matter",
      fobMattersItems: [
        "You have seven days. FOB codes expire seven days after the visit date. After that they will not go in and the visit may not be paid. Do not let them pile up.",
        "You can call from any phone. Unlike the phone method below, FOB codes do not have to be called in from the member's home phone.",
      ],
      method3Tag: "Method 3",
      method3Title: "Call in by phone",
      m3Desc:
        "Call from the member's home phone. Use the EVV phone number your coordinator gave you. There are two numbers — one for English, one for Spanish. Dial the one for the language you want the prompts in. If you don't have it, call the office at (972) 325-1598, ext. 4.",
      m3InTitle: "To clock in",
      m3InSteps: [
        "From the member's home phone, dial your EVV number.",
        "Press 1 for clock in.",
        "Enter your Time & Attendance PIN and confirm.",
        "Listen for 'Your call-in has been successfully registered.'",
      ],
      m3OutTitle: "To clock out",
      m3OutSteps: [
        "Dial the same EVV number and press 2 for clock out.",
        "Enter your Time & Attendance PIN.",
        "Enter the ID number for each duty performed. If refused, press star (*) then the duty ID.",
        "Dial 00 (or 000) to finish and listen for confirmation.",
      ],
      specialTitle: "Special situations",
      specialItems: [
        "Two members in the same home: clock in once and clock out once. At clock out, enter the first member's duties, dial 00, then the second member's duties, then dial 00 again. If you are not sure which member is primary, ask your coordinator first.",
        "Live-in cases: clock in when you first arrive. Clock out each morning at the time your coordinator gave you, and enter that day's duties then. The system opens the next shift automatically.",
      ],
      troubleTitle: "Troubleshooting when it doesn't work",
      troubleTh1: "What's happening",
      troubleTh2: "What to do",
      troubleshootingRows: [
        {
          q: "My PIN isn't working",
          a: "Try again carefully. After 3 wrong tries it locks. Call the office to reset.",
        },
        {
          q: "I never got a PIN / lost it",
          a: "Call the office at (972) 325-1598, ext. 4. We can look it up or reissue it.",
        },
        {
          q: "The FOB window is blank",
          a: "Press the power button on the front. If still blank, call the office.",
        },
        {
          q: "Clock-in shows red in the app",
          a: "It did not record. Try again. If it stays red, call the office before leaving.",
        },
        {
          q: "I forgot to clock in or out",
          a: "Call the office the same day so we can correct it promptly.",
        },
        {
          q: "I don't know my duty ID numbers",
          a: "Your coordinator gives you a duty list for each case. Call the office if you don't have yours.",
        },
        {
          q: "No cell signal",
          a: "Clock in and out in the app as normal. It sends when you get back in coverage.",
        },
        {
          q: "The member's phone isn't working",
          a: "Call the office before you leave. Do not skip the clock-out.",
        },
        {
          q: "I have FOB codes I haven't called in",
          a: "Call them in now. They expire seven days after the visit date.",
        },
      ],
      guidesTitle: "Official HHAeXchange guides",
      guidesDesc:
        "These are HHAeXchange's own guides. The phone instructions are a blank template — the dial-in numbers are not printed in it. Use the steps above, and call the office at (972) 325-1598, ext. 4 if you need your number.",
      guide1:
        "Clocking in and out with the HHAeXchange+ mobile app — Knowledge base",
      guide2: "Texas EVV phone instructions (PDF, ~1.2 MB) — Job aid",
      guide3:
        "Getting started with the alternative device (FOB), Texas (PDF, ~950 KB) — Job aid",
      guide4:
        "Video: Clocking in and out with the HHAeXchange+ mobile app (3:36) — Training video",
    },
    es: {
      badge: "Ayuda con EVV",
      title: "Cómo registrar entradas y salidas con EVV",
      subtitle:
        "Cada visita debe registrarse a través de EVV. Si no se registra, es posible que no se pague. Elija el método configurado para su caso:",
      btnMobile: "Aplicación Móvil",
      btnFob: "Dispositivo FOB",
      btnPhone: "Llamada Telefónica",
      urgentBanner: "¿Tiene problemas ahora mismo? Llame a la oficina al ",
      urgentTime:
        "lunes a viernes de 9:00 a.m. a 5:00 p.m. No deje la visita sin registrar.",
      afterHours: "Fuera del horario de oficina, llame a la ext. 2.",
      method1Tag: "Método 1",
      method1Title: "Aplicación móvil HHAeXchange+",
      m1InTitle: "Para registrar la entrada (Clock In)",
      m1InSteps: [
        "Abra la aplicación HHAeXchange+ e inicie sesión.",
        "Toque Horario de Hoy (Today's Schedule).",
        "Toque la visita que va a comenzar.",
        "En la pestaña Clock In/Out, toque Clock In.",
        "Elija su método de verificación: GPS si está en la casa del miembro, o Token de Seguridad si usa un dispositivo FOB.",
        "Verifique la hora que aparece en Clock In. El verde indica que funcionó. El rojo indica que no: inténtelo de nuevo y llame a la oficina si se mantiene en rojo.",
      ],
      m1OutTitle: "Para registrar la salida (Clock Out)",
      m1OutSteps: [
        "Abra la visita nuevamente y toque Clock Out.",
        "Revise la lista de tareas. Toque la marca de verificación para cada tarea completada y la X para cualquiera que el miembro haya rechazado. Si marca una tarea rechazada, elija un motivo.",
        "Si el plan del miembro requiere firma, entréguele el dispositivo para firmar. Si no puede firmar, toque Omitir (Skip) y elija un motivo: el botón Guardar permanece gris hasta que seleccione uno.",
        "Toque Guardar (Save). Verá una confirmación, luego toque OK.",
      ],
      goodToKnowTitle: "Información útil",
      goodToKnowItems: [
        "¿Sin señal en la casa del miembro? Registre entrada y salida normalmente. La aplicación guarda la visita y la envía una vez que su teléfono recupere señal.",
        "¿Atiende a dos miembros en el mismo hogar? Aún debe ingresar las tareas por separado para cada miembro.",
        "¿Visita fuera de la casa del miembro? Si su coordinador lo ha habilitado, toque el icono inferior izquierdo y marque Visita Comunitaria (Community Visit) antes de registrar la entrada.",
      ],
      method2Tag: "Método 2",
      method2Title: "Dispositivo FOB (Alternativo)",
      fobDesc:
        "El FOB es el pequeño dispositivo que se guarda en la casa del miembro. Tiene dos números que necesitará:",
      fobItem1:
        "ID del dispositivo (Device ID): el número de seis dígitos impreso en el frente del aparato.",
      fobItem2:
        "Código de acceso (Passcode): el número de ocho dígitos en la pequeña ventanilla. Cambia cada 30 segundos.",
      fobStartTitle: "Al inicio de la visita",
      fobStartSteps: [
        "Encienda el FOB y lea el código de acceso de ocho dígitos.",
        "Anótelo: este es su código de entrada.",
      ],
      fobEndTitle: "Al final de la visita",
      fobEndSteps: [
        "Encienda el FOB nuevamente y lea el nuevo código de acceso de ocho dígitos.",
        "Anótelo: este es su código de salida.",
      ],
      fobSubmitTitle: "Envío de códigos por teléfono",
      fobSubmitSteps: [
        "Llame al número de teléfono EVV que le dio su coordinador (o llame a la oficina al (972) 325-1598, ext. 4).",
        "Presione 3 para dispositivo FOB.",
        "Presione 3 nuevamente para entrada o salida de FOB.",
        "Ingrese su PIN de Tiempo y Asistencia.",
        "Ingrese el ID del dispositivo de seis dígitos.",
        "Ingrese el código de entrada y salida de ocho dígitos cuando se le solicite.",
        "Ingrese sus tareas una por una y marque 000 para terminar.",
      ],
      fobMattersTitle: "Dos cosas importantes",
      fobMattersItems: [
        "Tiene siete días. Los códigos del FOB vencen siete días después de la fecha de la visita. Después de eso no se aceptan y es posible que la visita no se pague. No deje que se acumulen.",
        "Puede llamar desde cualquier teléfono. A diferencia del método por teléfono, los códigos del FOB no tienen que registrarse desde el teléfono de la casa del miembro.",
      ],
      method3Tag: "Método 3",
      method3Title: "Llamada telefónica (Call in by phone)",
      m3Desc:
        "Llame desde el teléfono de la casa del miembro. Use el número de teléfono EVV que le dio su coordinador. Hay dos números: uno en inglés y otro en español. Marque el del idioma en que quiera escuchar las instrucciones. Si no lo tiene, llame a la oficina al (972) 325-1598, ext. 4.",
      m3InTitle: "Para registrar entrada",
      m3InSteps: [
        "Desde el teléfono de la casa del miembro, marque su número EVV.",
        "Presione 1 para registrar entrada.",
        "Ingrese su PIN de Tiempo y Asistencia y confirme.",
        "Escuche: 'Your call-in has been successfully registered.'",
      ],
      m3OutTitle: "Para registrar salida",
      m3OutSteps: [
        "Marque el mismo número EVV y presione 2 para registrar salida.",
        "Ingrese su PIN de Tiempo y Asistencia.",
        "Ingrese el número de ID para cada tarea realizada. Si fue rechazada, presione asterisco (*) y luego el ID de la tarea.",
        "Marque 00 (o 000) para terminar y escuchar la confirmación.",
      ],
      specialTitle: "Situaciones especiales",
      specialItems: [
        "Dos miembros en la misma casa: registre la entrada una vez y la salida una vez. Al registrar la salida, ingrese las tareas del primer miembro, marque 00, luego las tareas del segundo miembro y marque 00 otra vez. Si no sabe cuál miembro es el principal, pregunte primero a su coordinador.",
        "Casos con asistente que vive en la casa: registre la entrada cuando llegue por primera vez. Registre la salida cada mañana a la hora que le dio su coordinador e ingrese las tareas de ese día en ese momento. El sistema abre el siguiente turno automáticamente.",
      ],
      troubleTitle: "Solución de problemas",
      troubleTh1: "Qué está pasando",
      troubleTh2: "Qué hacer",
      troubleshootingRows: [
        {
          q: "Mi PIN no funciona",
          a: "Inténtelo de nuevo con cuidado. Después de 3 intentos incorrectos se bloquea. Llame a la oficina para restablecerlo.",
        },
        {
          q: "Nunca recibí un PIN / lo perdí",
          a: "Llame a la oficina al (972) 325-1598, ext. 4. Podemos buscarlo o reemitirlo.",
        },
        {
          q: "La ventana del FOB está en blanco",
          a: "Presione el botón de encendido en el frente. Si sigue en blanco, llame a la oficina.",
        },
        {
          q: "La hora de entrada se muestra en rojo en la app",
          a: "No se registró. Inténtelo de nuevo. Si se mantiene en rojo, llame a la oficina antes de irse.",
        },
        {
          q: "Olvidé registrar la entrada o salida",
          a: "Llame a la oficina el mismo día para que podamos corregirlo a tiempo.",
        },
        {
          q: "No sé los números de identificación de mis tareas",
          a: "Su coordinador le da una lista de tareas para cada caso. Llame a la oficina si no tiene la suya.",
        },
        {
          q: "No hay señal de celular",
          a: "Registre la entrada y la salida en la aplicación como siempre. Se envía cuando vuelva a tener señal.",
        },
        {
          q: "El teléfono del miembro no funciona",
          a: "Llame a la oficina antes de irse. No deje de registrar la salida.",
        },
        {
          q: "Tengo códigos del FOB que no he registrado",
          a: "Regístrelos ahora. Vencen siete días después de la fecha de la visita.",
        },
      ],
      guidesTitle: "Guías oficiales de HHAeXchange",
      guidesDesc:
        "Estas son guías propias de HHAeXchange. Las instrucciones telefónicas son una plantilla en blanco: los números de marcado no están impresos en ella. Use los pasos anteriores y llame a la oficina al (972) 325-1598, ext. 4 si necesita su número.",
      guide1:
        "Registro de entrada y salida con la app móvil HHAeXchange+ — Base de conocimientos",
      guide2:
        "Instrucciones telefónicas EVV de Texas (PDF, ~1.2 MB) — Guía de trabajo",
      guide3:
        "Primeros pasos con el dispositivo alternativo (FOB), Texas (PDF, ~950 KB) — Guía de trabajo",
      guide4:
        "Video: Registro de entrada y salida con la app móvil HHAeXchange+ (3:36) — Video de capacitación",
    },
  };
  const { data: t } = useCmsSection("employee-resources/evv", "main", defaultEvvCopy);

  const guides = [
    {
      href: "https://knowledge.hhaexchange.com/enterprise/Content/Documentation/Mobile/Mobi-N-Clock-In-Out-S.htm",
      label: t.guide1,
    },
    {
      href: "https://hhaxsupport.s3.amazonaws.com/SupportDocs/PROE%20Docs/Job%20Aids/Provider%20Job%20Aid%20-%20EVV%20Phone%20Instructions%20TX.pdf",
      label: t.guide2,
    },
    {
      href: "https://hhaxsupport.s3.amazonaws.com/SupportDocs/PROE%20Docs/Job%20Aids/Getting%20Started_Alt_Device_TX_Caregiver.pdf",
      label: t.guide3,
    },
    {
      href: "https://vimeo.com/1157356485",
      label: t.guide4,
    },
  ];

  const methodNav = [
    { href: "#method-1", tag: t.method1Tag, label: t.btnMobile },
    { href: "#method-2", tag: t.method2Tag, label: t.btnFob },
    { href: "#method-3", tag: t.method3Tag, label: t.btnPhone },
  ];

  return (
    <main data-cms-section="employee-resources/evv.main" className="min-h-screen bg-[#F4F4F2] text-base leading-relaxed text-[#07162C]/80">
      {/* ===== Header: centered ===== */}
      <section className="px-4 pb-10 pt-14 text-center sm:px-6 lg:pb-14 lg:pt-20">
        <div className="mx-auto max-w-3xl">
          <Pill label={t.badge} />
          <h1 className={`${heading} mt-6 text-4xl sm:text-5xl lg:text-6xl`}>
            {t.title}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-[#07162C]/70 sm:text-lg">
            {t.subtitle}
          </p>

          <nav
            aria-label={t.badge}
            className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {methodNav.map((m) => (
              <a
                key={m.href}
                href={m.href}
                className={`group flex items-center justify-between gap-4 rounded-2xl border border-[#07162C]/15 bg-[#E9EAE5] px-5 py-4 transition-colors hover:border-[#07162C] hover:bg-[#07162C] hover:text-white ${focusGold}`}
              >
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#996515] group-hover:text-[#E4B95A]">
                    {m.tag}
                  </span>
                  <span className="mt-0.5 block font-semibold text-[#07162C] group-hover:text-white">
                    {m.label}
                  </span>
                </span>
                <ArrowDown
                  size={18}
                  aria-hidden
                  className="shrink-0 text-[#07162C] group-hover:text-[#E4B95A]"
                />
              </a>
            ))}
          </nav>

          <div
            role="note"
            className="mt-6 flex items-start gap-3 rounded-2xl border border-[#E4B95A] bg-[#F6EBD2] p-4 text-left text-sm text-[#07162C] sm:p-5"
          >
            <AlertTriangle
              size={20}
              aria-hidden
              className="mt-0.5 shrink-0 text-[#996515]"
            />
            <p className="min-w-0 break-words leading-relaxed">
              {t.urgentBanner}
              <a
                href="tel:+19723251598,4"
                className="whitespace-nowrap font-mono font-bold underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07162C]"
              >
                {PHONE}, ext. 4
              </a>
              , {t.urgentTime} {t.afterHours}
            </p>
          </div>
        </div>
      </section>

      <div
        className={`${container} space-y-6 pb-16 pt-4 sm:space-y-8 lg:pb-24`}
      >
        {/* ===== Method 1 ===== */}
        <Method id="method-1" tag={t.method1Tag} title={t.method1Title}>
          <div>
            <H3>{t.m1InTitle}</H3>
            <Steps items={t.m1InSteps} />
          </div>
          <div>
            <H3>{t.m1OutTitle}</H3>
            <Steps items={t.m1OutSteps} />
          </div>
          <aside className="rounded-2xl border border-[#07162C]/10 bg-[#F4F4F2] p-5 sm:p-6">
            <h4 className="font-semibold text-[#07162C]">
              {t.goodToKnowTitle}
            </h4>
            <Bullets items={t.goodToKnowItems} />
          </aside>
        </Method>

        {/* ===== Method 2 ===== */}
        <Method id="method-2" tag={t.method2Tag} title={t.method2Title}>
          <div className="rounded-2xl border border-[#07162C]/10 bg-[#F4F4F2] p-5 sm:p-6">
            <p className="leading-relaxed text-[#07162C]/80">{t.fobDesc}</p>
            <Bullets items={[t.fobItem1, t.fobItem2]} />
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="min-w-0 rounded-2xl border border-[#07162C]/10 bg-[#F4F4F2] p-5 sm:p-6">
              <H3>{t.fobStartTitle}</H3>
              <Steps items={t.fobStartSteps} />
            </div>
            <div className="min-w-0 rounded-2xl border border-[#07162C]/10 bg-[#F4F4F2] p-5 sm:p-6">
              <H3>{t.fobEndTitle}</H3>
              <Steps items={t.fobEndSteps} />
            </div>
          </div>
          <div>
            <H3>{t.fobSubmitTitle}</H3>
            <Steps items={t.fobSubmitSteps} />
          </div>
          <aside className="rounded-2xl border border-[#07162C]/10 bg-[#F4F4F2] p-5 sm:p-6">
            <h4 className="font-semibold text-[#07162C]">
              {t.fobMattersTitle}
            </h4>
            <Bullets items={t.fobMattersItems} />
          </aside>
        </Method>

        {/* ===== Method 3 ===== */}
        <Method id="method-3" tag={t.method3Tag} title={t.method3Title}>
          <p className="leading-relaxed text-[#07162C]/80">{t.m3Desc}</p>
          <div>
            <H3>{t.m3InTitle}</H3>
            <Steps items={t.m3InSteps} />
          </div>
          <div>
            <H3>{t.m3OutTitle}</H3>
            <Steps items={t.m3OutSteps} />
          </div>
          <aside className="rounded-2xl border border-[#07162C]/10 bg-[#F4F4F2] p-5 sm:p-6">
            <h4 className="font-semibold text-[#07162C]">{t.specialTitle}</h4>
            <Bullets items={t.specialItems} />
          </aside>
        </Method>

        {/* ===== Troubleshooting ===== */}
        <section className={cardWhite}>
          <div className="border-b border-[#07162C]/10 pb-6">
            <Pill label="Support FAQ" />
            <h2 className={`${heading} mt-4 text-2xl sm:text-3xl`}>
              {t.troubleTitle}
            </h2>
          </div>
          <div className="md:overflow-hidden md:rounded-2xl md:border md:border-[#07162C]/10">
            <table className="block w-full border-collapse text-left md:table">
              <thead className="hidden bg-[#07162C] md:table-header-group">
                <tr>
                  <th
                    scope="col"
                    className="w-1/3 px-5 py-3.5 text-sm font-semibold text-[#E4B95A]"
                  >
                    {t.troubleTh1}
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-sm font-semibold text-[#E4B95A]"
                  >
                    {t.troubleTh2}
                  </th>
                </tr>
              </thead>
              <tbody className="block space-y-3 md:table-row-group md:space-y-0">
                {t.troubleshootingRows.map((row, i) => (
                  <tr
                    key={i}
                    className="block rounded-2xl border border-[#07162C]/10 p-4 md:table-row md:rounded-none md:border-0 md:border-b md:border-[#07162C]/10 md:p-0 md:last:border-b-0 md:odd:bg-white md:even:bg-[#F4F4F2]"
                  >
                    <th
                      scope="row"
                      className="mb-1 block break-words text-left font-semibold text-[#07162C] md:mb-0 md:table-cell md:px-5 md:py-4 md:align-top"
                    >
                      {row.q}
                    </th>
                    <td className="block break-words text-[#07162C]/80 leading-relaxed md:table-cell md:px-5 md:py-4">
                      {row.a}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ===== Official guides ===== */}
        <section className="rounded-3xl bg-[#07162C] p-6 text-white sm:p-10">
          <div>
            <Pill label="Resources" />
            <h2 className="ohh-serif mt-4 text-2xl font-light leading-tight tracking-tight text-[#E4B95A] sm:text-3xl">
              {t.guidesTitle}
            </h2>
          </div>
          <p className="mt-3 max-w-2xl leading-relaxed text-white/75">
            {t.guidesDesc}
          </p>
          <ul className="mt-6 space-y-3">
            {guides.map((g, i) => (
              <li key={i}>
                <a
                  href={g.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 transition-colors hover:border-[#E4B95A] sm:px-5 ${focusGold}`}
                >
                  <span className="min-w-0 break-words font-medium text-white">
                    {g.label}
                  </span>
                  <ExternalLink
                    size={16}
                    aria-hidden
                    className="shrink-0 text-[#E4B95A] transition-transform group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
          <CmsCustomSections pageSlug="employee-resources/evv" />
    </main>
  );
}
