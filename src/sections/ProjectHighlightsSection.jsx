import { useMediaQuery } from "react-responsive";
import { projectHighlights } from "../constants";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import gsap from "gsap";

const ProjectHighlightsSection = () => {
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  const [lists, setLists] = useState(projectHighlights);
  const amenitiesScrollerRef = useRef(null);
  const scrollDirectionRef = useRef(1);
  const userInteractingRef = useRef(false);
  const resumeTimerRef = useRef(null);
  const premiumAmenities = [
    "45 Acres of Total Area",
    "Plot Sizes from 383-720 sq.yds",
    "5650-7150 sft Built-up Area",
    "Club Aarunya - 50,000 sq.ft",
    "50 ft Spine Road | 40 ft Avenue Roads",
    "4 Car Parkings",
    "Biophilic Community",
    "Private Lake",
    "IGBC Gold Certified",
  ];


  useEffect(() => {
    if (isMobile) {
      setLists(projectHighlights.slice(0, 3));
    } else {
      setLists(projectHighlights);
    }
  }, [isMobile]);

  useGSAP(() => {
    // Only run animations on desktop
    if (!isMobile) {
      const titleSplit = SplitText.create(".highlights-title", {
        type: "chars",
      });
      const paragraphSplit = SplitText.create(".highlights-paragraph", {
        type: "words, lines",
        linesClass: "paragraph-line",
      });

      const contentTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".project-highlights-section",
          start: "top center",
        },
      });
      contentTl
        .from(titleSplit.chars, {
          yPercent: 100,
          stagger: 0.02,
          ease: "power2.out",
        })
        .from(paragraphSplit.words, {
          yPercent: 300,
          rotate: 3,
          ease: "power1.inOut",
          duration: 1,
          stagger: 0.01,
        });

      const titleTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".project-highlights-section",
          start: "top 80%",
        },
      });

      titleTl.to(".highlights-text-scroll", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(100% 0, 0 0, 0 100%, 100% 100%)",
        ease: "power1.inOut",
      });
    }
  }, [isMobile]);

  useEffect(() => {
    if (!isMobile || !amenitiesScrollerRef.current) return;

    const scroller = amenitiesScrollerRef.current;
    let rafId;
    let lastTimestamp = 0;
    const autoSpeed = 0.08; // px per ms (~80px/s)

    const stopUserInteraction = () => {
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
      resumeTimerRef.current = setTimeout(() => {
        userInteractingRef.current = false;
      }, 900);
    };

    const startUserInteraction = () => {
      userInteractingRef.current = true;
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
    };

    const animate = (timestamp) => {
      if (!lastTimestamp) lastTimestamp = timestamp;
      const delta = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      if (!userInteractingRef.current) {
        const maxScroll = scroller.scrollWidth - scroller.clientWidth;
        if (maxScroll > 0) {
          scroller.scrollLeft += autoSpeed * delta * scrollDirectionRef.current;

          if (scroller.scrollLeft >= maxScroll) {
            scroller.scrollLeft = maxScroll;
            scrollDirectionRef.current = -1;
          } else if (scroller.scrollLeft <= 0) {
            scroller.scrollLeft = 0;
            scrollDirectionRef.current = 1;
          }
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    scroller.addEventListener("pointerdown", startUserInteraction, {
      passive: true,
    });
    scroller.addEventListener("pointerup", stopUserInteraction, {
      passive: true,
    });
    scroller.addEventListener("pointercancel", stopUserInteraction, {
      passive: true,
    });
    scroller.addEventListener("touchstart", startUserInteraction, {
      passive: true,
    });
    scroller.addEventListener("touchend", stopUserInteraction, {
      passive: true,
    });
    scroller.addEventListener("scroll", stopUserInteraction, { passive: true });

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      scroller.removeEventListener("pointerdown", startUserInteraction);
      scroller.removeEventListener("pointerup", stopUserInteraction);
      scroller.removeEventListener("pointercancel", stopUserInteraction);
      scroller.removeEventListener("touchstart", startUserInteraction);
      scroller.removeEventListener("touchend", stopUserInteraction);
      scroller.removeEventListener("scroll", stopUserInteraction);
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
    };
  }, [isMobile]);

  return (
    <section id="nutrition" className="project-highlights-section">
      {/* <img
        src="/images/slider-dip.png"
        alt=""
        className="w-full object-cover"
      /> */}

      {isMobile ? (
        <div className="w-full px-4 pt-6 relative">
          <div className="relative z-10 w-full mb-8">
            <div className="relative flex flex-col justify-center items-center gap-2">
              <div className="overflow-hidden">
                <h2 className="highlights-title text-3xl font-bold text-center !text-[#513022] drop-shadow-[0_2px_8px_rgba(255,255,255,0.35)]">
                  Dawn-Lit
                </h2>
              </div>
              <div
                style={{ clipPath: "polygon(100% 0, 0 0, 0 100%, 100% 100%)" }}
                className="highlights-text-scroll !opacity-100 !-mt-1"
              >
                <div className="bg-yellow-brown pb-1 pt-0.5 px-3">
                  <h2 className="text-milk-yellow text-2xl font-bold">
                    Frontier
                  </h2>
                </div>
              </div>
            </div>
          </div>
          <img
            src="/images/page2pic.png"
            alt="Luxury 5BHK Triplex Villa Exterior In Tukkuguda – AarunyaVillas"
            className="w-full h-auto object-contain"
          />
        </div>
      ) : (
        <img
          src="/images/renders/highlight-villa.webp"
          alt="Luxury 5BHK Triplex Villa Exterior In Tukkuguda"
          className="big-img"
        />
      )}

      <div
        className={`flex flex-col md:flex-row justify-between items-start md:items-stretch px-4 sm:px-6 md:px-10 ${
          isMobile
            ? "mt-3 gap-3 pb-10"
            : "mt-6 sm:mt-8 md:mt-10 lg:mt-0 gap-4 sm:gap-6 md:gap-4 pb-[180px] sm:pb-[220px] md:pb-[180px] lg:pb-[200px]"
        }`}
      >
        {isMobile ? null : (
          <div className="relative inline-block w-full md:w-auto md:translate-y-20 translate-y-0">
            <div className="general-title relative flex flex-col justify-center items-center sm:items-start gap-6 sm:gap-10 md:gap-12 lg:gap-16 xl:gap-20">
              <div className="overflow-hidden place-self-center sm:place-self-start">
                <h2 className="highlights-title text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-[8.5rem] text-center sm:text-left">
                  Dawn-Lit
                </h2>
              </div>
              <div
                style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
                className="highlights-text-scroll place-self-center sm:place-self-start"
              >
                <div className="bg-yellow-brown pb-2 sm:pb-3 md:pb-4 lg:pb-5 pt-1 sm:pt-2 md:pt-2 lg:pt-0 px-2 sm:px-3 md:px-5 lg:px-8">
                  <h2 className="text-milk-yellow text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl">
                    Frontier
                  </h2>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* {!isMobile && (
          <div className="flex justify-center md:justify-end items-start md:items-center w-full md:w-auto translate-y-0 md:translate-y-5 mt-4 sm:mt-6 md:mt-0 md:pr-4 lg:pr-8">
            <div className="w-full max-w-sm sm:max-w-md md:max-w-md lg:max-w-lg bg-[#e8f5e8]/80 backdrop-blur-sm md:rounded-2xl md:px-6 md:py-4 lg:px-8 lg:py-5">
              <ul className="highlights-paragraph text-xs sm:text-sm md:text-sm lg:text-base text-center md:text-right font-paragraph leading-relaxed space-y-1 md:space-y-1.5 list-none">
                {premiumAmenities.map((item) => (
                  <li key={item}>{`● ${item}`}</li>
                ))}
              </ul>
            </div>
          </div>
        )} */}

        {isMobile ? (
          <div className="w-full px-3 mt-1">
            <div className="w-full rounded-2xl border border-[#e8ddca] bg-[#fdebd2] py-2.5 px-2.5 shadow-[0_6px_18px_rgba(0,0,0,0.10)]">
              <div
                ref={amenitiesScrollerRef}
                className="overflow-x-auto overflow-y-hidden whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
              >
                <div className="inline-flex gap-2 pr-3">
                  {premiumAmenities.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-full border border-[#caa06f]/60 bg-[#fff4de] px-3 py-1.5 text-[11px] font-medium tracking-wide text-[#6d4623]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="highlights-box">
            <div className="list-wrapper">
              {lists.map((highlight, index) => (
                <div
                  key={index}
                  className="relative flex-none shrink-0 col-center px-3 sm:px-4 md:px-5 lg:px-6"
                >
                  <div className="text-center">
                    <p className="text-[10px] sm:text-xs md:text-sm lg:text-base font-paragraph">
                      {highlight.label}
                    </p>
                    <p className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl tracking-tight font-bold mt-0.5">
                      {highlight.amount}
                    </p>
                  </div>

                  {index !== lists.length - 1 && (
                    <div className="spacer-border" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectHighlightsSection;
