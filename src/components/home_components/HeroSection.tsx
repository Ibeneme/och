"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "@/src/components/LocaleLink";
import { Phone, ArrowRight, Pause, Play } from "lucide-react";
import { useCmsSection } from "@/src/context/CmsContext";

const defaultHero = {
  en: {
    badge: "NOW ACCEPTING REFERRALS · DFW METROPLEX",
    title: "Helping you stay where you belong",
    subtitle:
      "Compassionate, professional home health care across the Dallas-Fort Worth Metroplex — individualized plans of care, coordinated with your physicians, delivered where you’re most comfortable: home.",
    legacy:
      "JACOP Healthcare Services, Inc., serving clients since 2010, is now doing business as One Community Home Health.",
    requestCare: "Request Care",
    requestCareHref: "/request-care",
    referPatient: "Refer a Patient",
    referPatientHref: "/referrals",
    phoneLabel: "(972) 325-1598, ext. 1",
    phoneHref: "tel:+19723251598,1",
    posterImage: "/assets/hero-poster.jpg",
    videoUrl: "/assets/hero.mp4",
    pauseVideo: "Pause video",
    playVideo: "Play video",
  },
  es: {
    badge: "AHORA SE ACEPTAN REFERENCIAS · DFW METROPLEX",
    title: "Ayudándole a quedarse donde pertenece",
    subtitle:
      "Cuidado de salud a domicilio compasivo y profesional en todo el Metroplex de Dallas-Fort Worth: planes de atención individualizados, coordinados con sus médicos y entregados donde se siente más cómodo: su hogar.",
    legacy:
      "JACOP Healthcare Services, Inc., que atiende a clientes desde 2010, ahora opera bajo el nombre de One Community Home Health.",
    requestCare: "Solicitar Cuidado",
    requestCareHref: "/request-care",
    referPatient: "Referir a un Paciente",
    referPatientHref: "/referrals",
    phoneLabel: "(972) 325-1598, ext. 1",
    phoneHref: "tel:+19723251598,1",
    posterImage: "/assets/hero-poster.jpg",
    videoUrl: "/assets/hero.mp4",
    pauseVideo: "Pausar video",
    playVideo: "Reproducir video",
  },
};

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  // Once the visitor pauses the video, the auto-play retries below leave it paused.
  const userPausedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(true);
  const { data: t, visible, sectionKey } = useCmsSection(
    "home",
    "hero",
    defaultHero
  );

  useLayoutEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const attemptPlay = async () => {
      if (userPausedRef.current) return;
      try {
        v.muted = true;
        await v.play();
      } catch {
        // autoplay blocked – poster background is already visible
      }
    };

    const syncPlaying = () => setIsPaused(v.paused);
    v.addEventListener("play", syncPlaying);
    v.addEventListener("pause", syncPlaying);
    syncPlaying();

    v.addEventListener("canplay", attemptPlay, { once: true });
    if (v.readyState >= 2) attemptPlay();

    const onInteract = () => {
      if (v.paused) attemptPlay();
    };
    window.addEventListener("touchstart", onInteract, {
      once: true,
      passive: true,
    });
    window.addEventListener("scroll", onInteract, {
      once: true,
      passive: true,
    });

    const onVis = () => {
      if (document.visibilityState === "visible" && v.paused) attemptPlay();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      v.removeEventListener("play", syncPlaying);
      v.removeEventListener("pause", syncPlaying);
      window.removeEventListener("touchstart", onInteract);
      window.removeEventListener("scroll", onInteract);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPausedRef.current = false;
      v.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      v.pause();
    }
  };

  if (!visible) return null;

  return (
    <section
      data-cms-section={sectionKey}
      className="relative w-full min-h-screen min-h-[80dvh] overflow-hidden flex items-center bg-[#051122] py-28 sm:py-32"
    >
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${t.posterImage || "/assets/hero-poster.jpg"}')`,
        }}
      >
        {t.videoUrl && (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={t.posterImage || "/assets/hero-poster.jpg"}
            disablePictureInPicture
            disableRemotePlayback
            className="absolute inset-0 w-full h-full min-h-full object-cover"
            // @ts-ignore
            webkit-playsinline="true"
          >
            <source src={t.videoUrl} type="video/mp4" />
          </video>
        )}
      </div>

      <div className="absolute inset-0 bg-black/40 z-[1]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-5xl text-white">
          <div className="inline-flex mb-6">
            <span className="inline-flex items-center gap-2 border border-white/30 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-white bg-white/10 backdrop-blur-sm">
              {t.badge}
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold leading-tight tracking-tight mb-5 drop-shadow-sm">
            {t.title} <span className="text-amber-400">.</span>
          </h1>

          <p className="max-w-4xl text-base sm:text-lg leading-relaxed text-white/90 mb-3">
            {t.subtitle}
          </p>
          <p className="max-w-4xl text-sm leading-relaxed text-white/70 mb-9">
            {t.legacy}
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href={t.requestCareHref || "/request-care"}
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-[#FBBF24] text-[#051122] text-[14.5px] font-bold px-6 py-3.5 rounded-full transition-all hover:shadow-lg active:scale-[0.98]"
            >
              {t.requestCare} <ArrowRight size={15} />
            </Link>
            <Link
              href={t.referPatientHref || "/referrals"}
              className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-white px-4 py-3.5 rounded-full hover:bg-white/10 transition-colors"
            >
              {t.referPatient}
            </Link>
            <a
              href={t.phoneHref || "tel:+19723251598,1"}
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-white/85 px-3 py-3.5 hover:text-white transition-colors"
            >
              <Phone size={15} /> {t.phoneLabel || "(972) 325-1598, ext. 1"}
            </a>
          </div>
        </div>
      </div>

      {t.videoUrl && (
        <button
          type="button"
          onClick={toggleVideo}
          className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/40 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4B95A] sm:bottom-6 sm:right-6"
        >
          {isPaused ? (
            <Play size={14} aria-hidden="true" />
          ) : (
            <Pause size={14} aria-hidden="true" />
          )}
          <span>{isPaused ? t.playVideo : t.pauseVideo}</span>
        </button>
      )}
    </section>
  );
}
