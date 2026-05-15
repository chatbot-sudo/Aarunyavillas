import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText, ScrollTrigger } from "gsap/all";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const CentralParkSection = () => {
  const containerRef = useRef(null);
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

  useGSAP(
    () => {
      if (isMobile) return;

      const titleSplit = SplitText.create(".park-title", {
        type: "chars",
      });

      gsap.from(titleSplit.chars, {
        yPercent: 120,
        rotateZ: 8,
        opacity: 0,
        stagger: 0.03,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
        },
      });

      gsap.to(".park-line", {
        color: "#1a2e1a",
        stagger: 0.8,
        ease: "power1.in",
        scrollTrigger: {
          trigger: ".park-poetry",
          start: "top 55%",
          end: "bottom 45%",
          scrub: true,
        },
      });

      gsap.from(".park-card-left", {
        x: -60,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".park-three-col",
          start: "top 60%",
        },
      });

      gsap.from(".park-card-right", {
        x: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".park-three-col",
          start: "top 60%",
        },
      });
    },
    { scope: containerRef, dependencies: [isMobile] }
  );

  const leftAmenities = [
    "Meditation Lawns",
    "Volleyball Court",
    "Pickleball Court",
    "Children's Play Area",
  ];

  const rightAmenities = [
    "Half Basketball Court",
    "Cricket Net",
    "Tennis Court",
    "Decks with Seating",
  ];

  const poetryLines = [
    "At the heart of Aarunya Villas Hyderabad,",
    "a landscape unfolds.",
    "Pathways that invite slow walks.",
    "Greens that open to the sky.",
    "Moments that ask nothing of you.",
    "Here, nature is not an escape,",
    "It is a constant.",
  ];

  const AmenityItem = ({ item, index, side }) => (
    <div className={`park-card-${side} group`}>
      <div className={`flex items-baseline gap-2.5 ${side === "right" ? "md:flex-row-reverse md:text-right" : ""}`}>
        <span className="text-light-brown text-base md:text-lg font-bold leading-none">
          {String(index).padStart(2, "0")}
        </span>
        <h3 className="text-xs sm:text-sm md:text-sm font-bold uppercase tracking-wider text-dark-brown group-hover:text-mid-brown transition-colors duration-300">
          {item}
        </h3>
      </div>
      <div className={`mt-2 ${side === "right" ? "md:mr-7 md:ml-0" : "ml-7"} h-px bg-dark-brown/10 group-hover:bg-mid-brown/30 transition-colors duration-500`} />
    </div>
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-milk overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-10 lg:px-16 pt-24 sm:pt-32 md:pt-36 pb-20 sm:pb-28 md:pb-32">
        <div className="overflow-hidden mb-16 md:mb-20">
          <h2 className="park-title text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[9rem] font-bold uppercase tracking-tight text-dark-brown leading-[0.95] text-center md:text-left">
            Central Park
          </h2>
        </div>

        {/* Mobile: stacked layout */}
        {isMobile ? (
          <>
            <div className="park-poetry mb-12 flex flex-col items-center">
              {poetryLines.map((line, index) => (
                <p
                  key={index}
                  className="park-line text-lg font-paragraph leading-[1.8] text-dark-brown text-center"
                >
                  {line}
                </p>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-y-5 gap-x-4">
              {[...leftAmenities, ...rightAmenities].map((item, index) => (
                <AmenityItem key={index} item={item} index={index + 1} side="left" />
              ))}
            </div>
            <div className="flex justify-center mt-12">
              <Link
                to="/central-park"
                className="group relative inline-flex items-center gap-3 px-7 py-3.5 bg-dark-brown text-milk rounded-full overflow-hidden transition-all hover:bg-mid-brown hover:scale-105"
              >
                <span className="relative z-10 font-bold uppercase tracking-widest text-sm">
                  Explore Central Park
                </span>
                <span className="relative z-10 text-xl group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </Link>
            </div>
          </>
        ) : (
          /* Desktop: three-column layout — amenities | poetry | amenities */
          <div className="park-three-col grid grid-cols-[1fr_2fr_1fr] gap-8 lg:gap-12 items-start">
            {/* Left amenities 1-4 */}
            <div className="flex flex-col gap-6 lg:gap-8 pt-4">
              {leftAmenities.map((item, index) => (
                <AmenityItem key={index} item={item} index={index + 1} side="left" />
              ))}
            </div>

            {/* Center poetry */}
            <div className="park-poetry flex flex-col items-center">
              {poetryLines.map((line, index) => (
                <p
                  key={index}
                  className="park-line text-lg md:text-xl lg:text-2xl font-paragraph leading-[1.8] md:leading-[2] text-center"
                  style={{ color: "#1a2e1a30" }}
                >
                  {line}
                </p>
              ))}
            </div>

            {/* Right amenities 5-8 */}
            <div className="flex flex-col gap-6 lg:gap-8 pt-4">
              {rightAmenities.map((item, index) => (
                <AmenityItem key={index} item={item} index={index + 5} side="right" />
              ))}
            </div>
          </div>
        )}

        {!isMobile && (
          <div className="flex justify-center mt-16 lg:mt-20">
            <Link
              to="/central-park"
              className="group relative inline-flex items-center gap-4 px-8 py-4 bg-dark-brown text-milk rounded-full overflow-hidden transition-all hover:bg-mid-brown hover:scale-105"
            >
              <span className="relative z-10 font-bold uppercase tracking-widest text-sm md:text-base">
                Explore Central Park
              </span>
              <span className="relative z-10 text-xl group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default CentralParkSection;
