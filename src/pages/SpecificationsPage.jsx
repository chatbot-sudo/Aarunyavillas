import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import NavBar from "../components/NavBar";
import LocationFooterSection from "../sections/LocationFooterSection";
import { villaSpecifications, utilitiesAndServices } from "../constants/specifications";
import useSeo from "../hooks/useSeo";
import { SEO } from "../constants/seo";

gsap.registerPlugin(ScrollTrigger, SplitText);

const SpecGroup = ({ group }) => (
  <div className="spec-group break-inside-avoid mb-9">
    <h3 className="text-white text-sm md:text-base font-bold uppercase tracking-[0.2em] mb-4">
      {group.title}
    </h3>
    <ul className="space-y-3">
      {group.items.map((item, i) => (
        <li
          key={i}
          className="text-white/85 text-sm md:text-[0.95rem] leading-[1.65] font-paragraph pl-4 relative"
        >
          <span className="absolute left-0 top-2.5 w-1.5 h-1.5 rounded-full bg-light-brown" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const SpecificationsPage = () => {
  useSeo(SEO.specifications);

  const containerRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useGSAP(
    () => {
      const titleSplit = SplitText.create(".specs-title", { type: "chars" });
      gsap.from(titleSplit.chars, {
        yPercent: 110,
        opacity: 0,
        stagger: 0.025,
        duration: 0.9,
        ease: "power3.out",
      });

      gsap.from(".spec-group", {
        y: 28,
        opacity: 0,
        stagger: 0.05,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: { trigger: ".villa-specs-grid", start: "top 80%" },
      });

      gsap.from(".util-spec-group", {
        y: 28,
        opacity: 0,
        stagger: 0.05,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: { trigger: ".utilities-grid", start: "top 80%" },
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="bg-[#1f3810] min-h-screen w-full overflow-x-hidden">
      <NavBar />

      {/* Hero */}
      <section className="relative w-full pt-32 md:pt-40 pb-12 md:pb-16 px-5 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <span className="block text-light-brown text-xs md:text-sm uppercase tracking-[0.4em] font-paragraph mb-4">
            Crafted to Endure
          </span>
          {/* SEO H1 — keywords for crawlers; visible title stays decorative. */}
          <h1 className="sr-only">
            Specifications Of 5BHK Triplex Villas In Tukkuguda
          </h1>
          <div className="overflow-hidden">
            <div className="specs-title text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-bold uppercase text-white leading-[1.05] tracking-tight whitespace-nowrap">
              Specifications
            </div>
          </div>
          <p className="mt-6 md:mt-8 max-w-2xl text-white/75 text-base md:text-lg leading-relaxed font-paragraph">
            Every Aarunya villa is built to last — from the structure and finishes
            to the fittings and services. Below is the full specification of what
            comes with your home and the township around it.
          </p>
        </div>
      </section>

      {/* Hero image — interior reference */}
      <section className="px-5 md:px-12 lg:px-20 mb-16 md:mb-24">
        <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
          <img
            src="/images/renders/living.webp"
            alt="Premium Specifications – 5BHK Triplex Villas In Tukkuguda"
            className="w-full h-[260px] sm:h-[360px] md:h-[460px] lg:h-[540px] object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* Villa specifications */}
      <section className="px-5 md:px-12 lg:px-20 pb-20 md:pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10 md:mb-14 border-b border-white/15 pb-5">
            <h2 className="text-2xl md:text-4xl font-bold uppercase text-white tracking-tight">
              Villa Specifications
            </h2>
            <span className="text-white/40 text-xs uppercase tracking-[0.3em] hidden md:block">
              Built To Last
            </span>
          </div>

          <div className="villa-specs-grid grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20">
            {villaSpecifications.map((group) => (
              <SpecGroup key={group.title} group={group} />
            ))}
          </div>
        </div>
      </section>

      {/* Utilities & services */}
      <section className="px-5 md:px-12 lg:px-20 pb-24 md:pb-32 bg-[#1a3010]">
        <div className="max-w-7xl mx-auto pt-20 md:pt-28">
          <div className="flex items-end justify-between mb-10 md:mb-14 border-b border-white/15 pb-5">
            <h2 className="text-2xl md:text-4xl font-bold uppercase text-white tracking-tight">
              Utilities & Services
            </h2>
            <span className="text-white/40 text-xs uppercase tracking-[0.3em] hidden md:block">
              Township Grade
            </span>
          </div>

          <div className="utilities-grid grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20">
            {utilitiesAndServices.map((group) => (
              <div key={group.title} className="util-spec-group break-inside-avoid mb-9">
                <h3 className="text-white text-sm md:text-base font-bold uppercase tracking-[0.2em] mb-4">
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((item, i) => (
                    <li
                      key={i}
                      className="text-white/85 text-sm md:text-[0.95rem] leading-[1.65] font-paragraph pl-4 relative"
                    >
                      <span className="absolute left-0 top-2.5 w-1.5 h-1.5 rounded-full bg-light-brown" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-10 text-white/40 text-xs md:text-sm font-paragraph italic">
            Specifications are subject to change at the discretion of the developer
            without prior notice. All brand mentions are indicative; equivalent
            reputed brands may be substituted.
          </p>
        </div>
      </section>

      <LocationFooterSection />
    </div>
  );
};

export default SpecificationsPage;
