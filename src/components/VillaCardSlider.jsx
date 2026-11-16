import { useGSAP } from "@gsap/react";
import { villaProfiles } from "../constants";
import gsap from "gsap";
import { useRef, useState, useEffect } from "react";
import { useMediaQuery } from "react-responsive";
import { useNavigate } from "react-router-dom";
import ProjectAccessModal from "./ProjectAccessModal";
import { isLeadCaptured, onLeadCaptured } from "../utils/leadCapture";

const VillaCardSlider = () => {
  const sliderRef = useRef();
  const navigate = useNavigate();
  const [isPhoneVerified, setIsPhoneVerified] = useState(isLeadCaptured());
  const [showPhonePopup, setShowPhonePopup] = useState(false);
  const [pendingVilla, setPendingVilla] = useState(null);

  // Stay in sync with lead capture done in any other component/tab.
  useEffect(() => {
    const sync = () => setIsPhoneVerified(isLeadCaptured());
    sync();
    return onLeadCaptured(sync);
  }, []);

  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });

  const handleVillaClick = (villa) => {
    const villaId = villa.id;

    // isPhoneVerified is kept in sync via the lead-captured broadcast, so a
    // visitor who just submitted a form elsewhere is never re-prompted.
    if (!isPhoneVerified) {
      setPendingVilla(villa);
      setShowPhonePopup(true);
      return;
    }

    navigate(`/villa/${villaId}`);
    // Scroll to top after navigation
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
  };

  useGSAP(() => {
    // Force reset all elements to initial positions
    gsap.set(
      [
        ".general-title",
        ".first-text-split",
        ".villa-title-scroll",
        ".second-text-split",
      ],
      {
        xPercent: 0,
        x: 0,
        clearProps: "transform",
      }
    );

    if (sliderRef.current) {
      // Set slider initial position
      gsap.set(sliderRef.current, { x: 0 });
    }

    if (!isTablet && sliderRef.current) {
      // Force a reflow to ensure dimensions are calculated correctly in Safari
      const slider = sliderRef.current;
      slider.offsetHeight; // Force reflow
      
      const scrollAmount = slider.scrollWidth - slider.offsetWidth;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".slider-wrapper",
          start: "top top",
          end: `+=${scrollAmount + 1500}`,
          scrub: 1,
          pin: ".villa-showcase-section",
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          // Force Safari to recalculate on refresh
          onRefresh: (self) => {
            const newScrollAmount = slider.scrollWidth - slider.offsetWidth;
            self.vars.end = `+=${newScrollAmount + 1500}`;
          },
        },
      });

      tl.to(slider, {
        x: () => -(slider.scrollWidth - slider.offsetWidth),
        ease: "none",
      });
    }
  }, [isTablet]);

  return (
    <>
      <div ref={sliderRef} className="slider-wrapper">
        <div className="flavors">
          {villaProfiles.map((villa) => (
            <div
              key={villa.name}
              onClick={() => handleVillaClick(villa)}
              className={`relative z-30 w-[85vw] sm:w-96 md:w-[90vw] lg:w-[40vw] h-72 sm:h-80 md:h-[50vh] lg:h-[60vh] flex-none ${villa.rotation} overflow-hidden rounded-2xl sm:rounded-3xl cursor-pointer group transition-all duration-300 hover:scale-105`}
            >
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 z-20" />
              
              {/* Permanent Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 pointer-events-none" />

              {/* Click indicator */}
              <div className="absolute top-4 right-4 z-30 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                View Details →
              </div>

              <img
                src={villa.image}
                alt={`Villa ${villa.name} – 5BHK Triplex Villas For Sale In Tukkuguda – AarunyaVillas`}
                className="drinks transition-transform duration-300 group-hover:scale-110"
              />

              <div className="absolute md:bottom-10 md:left-10 bottom-5 left-5 z-20 md:max-w-[80%]">
                <h3 className="text-milk text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold uppercase tracking-tight transition-transform duration-300 group-hover:scale-105">
                  {villa.name}
                </h3>
                <p className="text-white/80 font-paragraph text-xs sm:text-sm md:text-sm lg:text-base mt-1 md:mt-2 leading-snug">
                  {villa.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Access Modal (Updated to Name, Phone, and Email fields) */}
      <ProjectAccessModal
        isOpen={showPhonePopup}
        onClose={() => {
          setShowPhonePopup(false);
          setPendingVilla(null);
        }}
        onSuccess={() => {
          setIsPhoneVerified(true);
        }}
        pendingVillaId={pendingVilla?.id}
        villaName={pendingVilla?.name}
        title="Exclusive Access"
        subtitle="Please enter your name, phone number, and email to view villa details."
      />
    </>
  );
};

export default VillaCardSlider;
