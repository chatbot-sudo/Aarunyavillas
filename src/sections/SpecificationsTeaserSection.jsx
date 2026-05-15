import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Link } from "react-router-dom";
import { specificationsHighlights } from "../constants/specifications";

const SpecificationsTeaserSection = () => {
  useGSAP(() => {
    gsap.from(".specs-teaser-pill", {
      y: 18,
      opacity: 0,
      stagger: 0.06,
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".specs-teaser-section",
        start: "top 78%",
      },
    });
  }, []);

  return (
    <section className="specs-teaser-section relative w-full bg-[#1f3810] py-16 sm:py-20 md:py-24 px-5 sm:px-8 md:px-12 lg:px-16 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block text-[10px] sm:text-xs uppercase tracking-[0.4em] text-light-brown font-paragraph mb-4">
              Specifications
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold uppercase text-white leading-[1.05] tracking-tight">
              Built to Last,
              <br className="hidden sm:block" /> Down to the Detail.
            </h2>
            <p className="mt-5 sm:mt-6 max-w-xl text-white/75 text-sm sm:text-base md:text-[1.05rem] leading-relaxed font-paragraph">
              From the RCC structure and large-format vitrified flooring to fittings
              by Kohler, Grohe and Legrand — every Aarunya villa is specified to
              endure. Power, water, security and landscaping operate at township
              grade.
            </p>

            <Link
              to="/specifications"
              className="mt-8 sm:mt-10 group inline-flex items-center gap-3 px-7 py-3.5 bg-light-brown text-dark-brown rounded-full overflow-hidden transition-all hover:bg-milk hover:scale-105"
            >
              <span className="font-bold uppercase tracking-widest text-sm">
                View Full Specifications
              </span>
              <span className="text-xl group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </Link>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {specificationsHighlights.map((h) => (
                <div
                  key={h.label}
                  className="specs-teaser-pill rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm px-4 py-4 sm:py-5"
                >
                  <p className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider leading-snug">
                    {h.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecificationsTeaserSection;
