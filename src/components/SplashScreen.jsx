import { useEffect, useState } from "react";

const MIN_DURATION_MS = 2400;
const MAX_DURATION_MS = 4000;
const FADE_OUT_MS = 800;

const SplashScreen = ({ onDone }) => {
  const [exiting, setExiting] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let dismissTimer;
    let hardCapTimer;

    const triggerDismiss = () => {
      const elapsed = performance.now() - start;
      const wait = Math.max(0, MIN_DURATION_MS - elapsed);
      dismissTimer = window.setTimeout(() => setExiting(true), wait);
    };

    if (document.readyState === "complete") {
      triggerDismiss();
    } else {
      window.addEventListener("load", triggerDismiss, { once: true });
    }

    hardCapTimer = window.setTimeout(() => setExiting(true), MAX_DURATION_MS);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("load", triggerDismiss);
      window.clearTimeout(dismissTimer);
      window.clearTimeout(hardCapTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    if (!exiting) return;
    document.body.style.overflow = "";
    const t = window.setTimeout(() => {
      setRemoved(true);
      onDone?.();
    }, FADE_OUT_MS);
    return () => window.clearTimeout(t);
  }, [exiting, onDone]);

  if (removed) return null;

  return (
    <div
      aria-hidden={exiting}
      role="status"
      className={`fixed inset-0 z-[9999] overflow-hidden bg-[#0a0f0a] transition-opacity duration-[800ms] ease-out ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Hero photo with slow Ken Burns zoom */}
      <picture>
        <source
          type="image/avif"
          srcSet="/splash/villa-hero-1280.avif 1280w, /splash/villa-hero-1920.avif 1920w"
          sizes="100vw"
        />
        <source
          type="image/webp"
          srcSet="/splash/villa-hero-1280.webp 1280w, /splash/villa-hero-1920.webp 1920w"
          sizes="100vw"
        />
        <img
          src="/splash/villa-hero-1280.webp"
          alt="5BHK Triplex Premium Villas In Tukkuguda – AarunyaVillas"
          className="splash-photo absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
      </picture>

      {/* Dark gradient overlay (top → bottom) for text contrast */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(8,15,8,0.55) 0%, rgba(8,15,8,0.35) 40%, rgba(8,15,8,0.75) 100%)",
        }}
      />

      {/* Vignette */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      {/* Logo + tagline */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
        <img
          src="/aarunya.svg"
          alt="AarunyaVillas – 5BHK Triplex Premium Villas In Tukkuguda"
          className="splash-logo w-44 sm:w-56 md:w-64 lg:w-72 select-none"
          style={{ filter: "brightness(0) invert(1)" }}
          draggable={false}
        />
        <span className="splash-tagline mt-5 text-[10px] sm:text-xs uppercase tracking-[0.5em] text-white/85 font-paragraph">
          A Dawn-Lit Frontier
        </span>
        <span className="splash-rule mt-6 block h-px w-12 bg-white/40" />
      </div>

      <style>{`
        @keyframes splash-ken-burns {
          0%   { transform: scale(1.02) translate(0, 0); }
          100% { transform: scale(1.10) translate(-1.5%, -1%); }
        }
        @keyframes splash-fade-up {
          0%   { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes splash-rule-grow {
          0%   { opacity: 0; transform: scaleX(0); }
          100% { opacity: 1; transform: scaleX(1); }
        }

        @keyframes splash-photo-in {
          0%   { opacity: 0; }
          100% { opacity: 1; }
        }
        .splash-photo {
          transform-origin: center center;
          opacity: 0;
          animation:
            splash-photo-in 1000ms ease-out forwards,
            splash-ken-burns 5500ms ease-out forwards;
        }
        .splash-logo {
          opacity: 0;
          animation: splash-fade-up 1100ms cubic-bezier(0.22, 0.61, 0.36, 1) 500ms forwards;
        }
        .splash-tagline {
          opacity: 0;
          animation: splash-fade-up 1000ms ease-out 1100ms forwards;
        }
        .splash-rule {
          opacity: 0;
          transform-origin: center;
          animation: splash-rule-grow 900ms ease-out 1400ms forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .splash-photo,
          .splash-logo,
          .splash-tagline,
          .splash-rule {
            animation-duration: 1ms !important;
            animation-delay: 0ms !important;
          }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
