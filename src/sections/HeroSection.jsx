import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useEffect, useRef } from "react";
import { useMediaQuery } from "react-responsive";

const HeroSection = () => {
  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });
  const heroVideoRef = useRef(null);

  useGSAP(() => {
    const titleSplit = SplitText.create(".hero-title", {
      type: "words,chars",
    });

    const tl = gsap.timeline({
      delay: 1,
    });

    tl.to(".hero-content", {
      opacity: 1,
      y: 0,
      ease: "power1.inOut",
    })
      .to(
        ".hero-text-scroll",
        {
          duration: 1,
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "circ.out",
        },
        "-=0.5",
      )
      .from(
        titleSplit.chars,
        {
          yPercent: 200,
          stagger: 0.02,
          ease: "power2.out",
        },
        "-=0.5",
      );

    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-container",
        start: "1% top",
        end: "bottom top",
        scrub: true,
      },
    });
    heroTl.to(".hero-container", {
      rotate: 7,
      scale: 0.9,
      yPercent: 30,
      ease: "power1.inOut",
    });
  });

  useEffect(() => {
    if (!heroVideoRef.current) return;

    const video = heroVideoRef.current;
    const tryPlay = () => {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    };

    tryPlay();
    const retryTimer = setTimeout(tryPlay, 350);

    return () => clearTimeout(retryTimer);
  }, [isTablet]);

  const renderHeroVideo = (preloadValue) => (
    <video
      ref={heroVideoRef}
      src="/videos/hero-bg.webm"
      aria-label="5BHK Triplex Premium Villas In Tukkuguda – AarunyaVillas"
      autoPlay
      muted
      loop
      playsInline
      preload={preloadValue}
      poster="/images/big-img.jpg"
      onCanPlay={() => {
        const playPromise = heroVideoRef.current?.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      }}
      className="absolute inset-0 w-full h-full object-cover"
    />
  );

  return (
    <section id="hero" className="bg-main-bg w-full overflow-hidden">
      <div className="hero-container">
        {isTablet ? renderHeroVideo("metadata") : renderHeroVideo("auto")}
        {/* Black overlay mask */}
        <div className="absolute inset-0 bg-black/50 z-[1]"></div>
        <div className="hero-content opacity-0 relative z-[2]">
          {/* SEO H1 — keywords for crawlers/screen readers; visible brand
              headline below stays as the designed decorative element. */}
          <h1 className="sr-only">
            5BHK Triplex Premium Villas In Tukkuguda | Aarunya Villas
          </h1>
          <div className="overflow-hidden w-full flex justify-center">
            <div className={`hero-title ${isTablet ? "!text-white" : ""}`}>
              <span className="block">Halcyon Lifestyle</span>
              <span className="block">Redefined</span>
            </div>
          </div>
          {/* <div
            style={{
              clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
            }}
            className="hero-text-scroll"
          >
            <div className="hero-subtitle">
              <h1>Aarunya Villas</h1>
            </div>
          </div> */}
          <h2 className="text-white text-center">
            <span className="block">Sunlit spaces. Open skies.</span>
            <span className="block">
              A community rooted in biophilic living, where life begins gently,
              every day.
            </span>
          </h2>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
