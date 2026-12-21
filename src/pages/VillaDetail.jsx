import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { getVillaById, villaDetails } from "../constants/villaDetails";
import { Icons } from "../components/Icons";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "react-responsive";
import LocationFooterSection from "../sections/LocationFooterSection";
import FloorPlanImage from "../components/FloorPlanImage";
import { useEnquiry } from "../context/EnquiryContext";

gsap.registerPlugin(ScrollTrigger);

const VillaDetail = () => {
  const { villaId } = useParams();
  const navigate = useNavigate();
  const { openEnquireModal } = useEnquiry();
  const villa = getVillaById(villaId);
  const containerRef = useRef(null);
  const featuresTrackRef = useRef(null);
  const [activeFloorIndex, setActiveFloorIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Determine if we need detailed tabs (e.g. for The Aira where we have multiple plans per variant)
  // or simple tabs (e.g. for Arna where 1 variant = 1 plan)
  const uniqueVariants = [...new Set(villa?.floorPlans?.map(p => p.variant).filter(Boolean))];
  const hasMultiplePlansPerVariant = villa?.floorPlans?.length > uniqueVariants.length;

  const activePlan = villa?.floorPlans?.[activeFloorIndex];

  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });

  useEffect(() => {
    // Reset state when villa changes
    setActiveFloorIndex(0);
    setActiveImageIndex(0);
    setIsModalOpen(false);
    setIsMenuOpen(false);

    // Check for floor index in URL search params
    const urlParams = new URLSearchParams(window.location.search);
    const floorIndex = urlParams.get('floorIndex');
    
    if (floorIndex !== null && !isNaN(floorIndex)) {
      const index = parseInt(floorIndex);
      if (index >= 0 && index < villa?.floorPlans?.length) {
        setActiveFloorIndex(index);
        setActiveImageIndex(0); // Reset image index when changing floor plan
      }
    }
    
    // Handle hash navigation
    if (window.location.hash === "#floor-plans") {
      const element = document.getElementById("floor-plans");
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [villaId, villa]);

  useEffect(() => {
    if (isModalOpen) {
      const modalContainer = document.getElementById('modal-scroll-container');
      if (modalContainer) {
        const target = modalContainer.children[activeImageIndex];
        if (target) {
          target.scrollIntoView({ behavior: 'instant' });
        }
      }
    }
  }, [isModalOpen]);

  useGSAP(() => {
    if (!villa) return;

    // Force refresh ScrollTrigger to ensure positions are correct after navigation
    ScrollTrigger.refresh();

    // Hero Animation - Parallax Effect
    gsap.to(".hero-bg", {
      yPercent: 50,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.to(".hero-content", {
      yPercent: -50,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // Sections Scroll Animations (Scrubbing)
    // Overview Text Reveal
    gsap.from(".overview-text", {
      opacity: 0,
      y: 100,
      duration: 1,
      stagger: 0.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".overview-section",
        start: "top bottom", 
        end: "top 20%",
        scrub: 1
      }
    });

    // Features Horizontal Scroll (Desktop)
    if (!isTablet && featuresTrackRef.current) {
      const scrollAmount = featuresTrackRef.current.scrollWidth - window.innerWidth;
      
      gsap.to(featuresTrackRef.current, {
        x: -scrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: ".features-section",
          start: "top top",
          end: `+=${scrollAmount}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        }
      });
    } else {
      // Mobile/Tablet: simple reveal (avoid scrub jitter while swiping horizontally)
      gsap.from(".feature-card", {
        opacity: 0,
        y: 40,
        scale: 0.9,
        stagger: 0.12,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".features-section",
          start: "top bottom",
          toggleActions: "play none none none"
        }
      });
    }

    // Specs Grid Animation
    gsap.from(".spec-item", {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".specs-section",
        start: "top 85%",
        toggleActions: "play none none none"
      }
    });

    // Floor Plans Slide In
    // Play once when the section enters view. A scroll-scrubbed version left
    // the plan panel half-faded and shifted left (overlapping the layout list)
    // while the section was on screen.
    // Uses IntersectionObserver rather than ScrollTrigger: the pinned features
    // section above shifts ScrollTrigger's computed positions, which made this
    // reveal fire ~1,200px late.
    const floorSection = containerRef.current?.querySelector(".floor-plans-section");
    const floorItems = containerRef.current
      ? [...containerRef.current.querySelectorAll(".floor-plan-item")]
      : [];
    let floorObserver;
    if (floorSection && floorItems.length) {
      gsap.set(floorItems, { x: -40, opacity: 0 });
      floorObserver = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          gsap.to(floorItems, {
            x: 0,
            opacity: 1,
            stagger: 0.15,
            duration: 0.8,
            ease: "power2.out",
            clearProps: "transform,opacity",
          });
          floorObserver.disconnect();
        },
        { threshold: 0.15 }
      );
      floorObserver.observe(floorSection);
    }

    return () => floorObserver?.disconnect();

  }, { scope: containerRef, dependencies: [villa, isTablet] });

  if (!villa) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-main-bg text-milk">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Villa Not Found</h1>
          <button onClick={() => navigate("/")} className="underline">Return Home</button>
        </div>
      </div>
    );
  }

  return (
    <div key={villaId} ref={containerRef} className="w-full bg-milk overflow-x-hidden">
      {/* Navbar Overlay */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center pointer-events-none">
        <button 
          onClick={() => navigate("/")}
          className="pointer-events-auto flex items-center gap-2 font-bold text-sm md:text-base bg-black/20 backdrop-blur-md border border-white/10 text-white px-4 py-2 rounded-full hover:bg-black/40 transition-all duration-300"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          BACK
        </button>
        
        <div className="flex items-center gap-3 pointer-events-auto">
          <button
            onClick={openEnquireModal}
            className="bg-gradient-to-r from-light-brown to-mid-brown hover:from-[#9dcc6d] hover:to-[#68a044] text-dark-brown font-bold text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 uppercase tracking-wider cursor-pointer border border-white/30"
          >
            Enquire Now
          </button>

          <div className="relative">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="bg-white/10 backdrop-blur-md p-2 rounded-lg border border-white/10 hover:bg-white/20 transition-all duration-300"
            >
              <img
                src="/aarunya.svg"
                alt="AarunyaVillas – 5BHK Triplex Premium Villas In Tukkuguda"
                className="w-16 md:w-20 opacity-100"
              />
            </button>

          {isMenuOpen && (
            <div className="absolute top-full right-0 mt-2 w-56 bg-dark-brown/95 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl animate-fade-in flex flex-col">
              {['the-aira', 'the-arna', 'the-aura'].map((id) => {
                const v = villaDetails[id];
                return (
                  <button
                    key={v.id}
                    onClick={() => {
                      navigate(`/villa/${v.id}`);
                      setIsMenuOpen(false);
                    }}
                    className={`px-6 py-4 text-left text-sm font-bold uppercase tracking-wide transition-colors duration-300 border-b border-white/5 last:border-none ${
                      v.id === villaId
                        ? "text-light-brown bg-white/5"
                        : "text-white hover:bg-white/10 hover:text-light-brown"
                    }`}
                  >
                    {v.name}
                  </button>
                );
              })}
            </div>
          )}
          
          {/* Backdrop to close menu */}
          {isMenuOpen && (
            <div 
              className="fixed inset-0 z-[-1]" 
              onClick={() => setIsMenuOpen(false)}
            />
          )}
          </div>
        </div>
      </nav>

      {/* Hero Section - Parallax & Clean */}
      <section className="hero-section relative w-full h-screen overflow-hidden bg-main-bg">
        <div className="hero-bg absolute inset-0 w-full h-[120%] -top-[10%]">
          <img 
            src={villa.hero.image} 
            alt={`Villa ${villa.name} – Luxury 5BHK Triplex Villa Exterior In Tukkuguda – AarunyaVillas`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        
        <div className="hero-content relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-milk text-[12vw] md:text-[10vw] font-bold uppercase leading-[0.8] tracking-tighter mb-4 mix-blend-overlay">
            {villa.name}
          </h1>
          <p className="text-milk text-xl md:text-2xl font-medium tracking-widest uppercase opacity-90">
            {villa.tagline}
          </p>
        </div>
      </section>

      {/* Overview Section - Minimal & Scrubbed */}
      <section className="overview-section min-h-[70vh] md:min-h-screen flex items-center py-16 md:py-24 px-5 md:px-12 bg-milk">
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-10 md:gap-24">
          <div className="overview-text">
            <h2 className="text-6xl sm:text-7xl md:text-[15rem] leading-[0.9] font-bold text-dark-brown lowercase mb-4 md:mb-8" style={{ fontFamily: '"Samarkan", serif' }}>
              {villa.overview.title}
            </h2>
          </div>
          <div className="overview-text self-end">
            <p className="text-base sm:text-lg md:text-2xl leading-relaxed text-dark-brown/80 font-medium mb-8 md:mb-12">
              {villa.overview.description}
            </p>
            <div className="space-y-3 md:space-y-4 border-t border-dark-brown/20 pt-5 md:pt-8">
              {villa.overview.highlights.map((highlight, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className="w-1.5 h-1.5 bg-dark-brown rounded-full" />
                  <span className="text-dark-brown text-sm sm:text-base md:text-lg uppercase tracking-wide">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        className={`features-section bg-main-bg text-milk ${
          isTablet
            ? "overflow-hidden py-8"
            : "h-screen overflow-hidden flex flex-col justify-center"
        }`}
      >
        <div className="w-full pl-4 md:pl-12 mb-4 lg:mb-0 lg:absolute lg:top-12 lg:left-0 z-10">
          <h2 className="text-[10vw] md:text-[8vw] leading-none font-bold opacity-20 select-none uppercase">
            Features
          </h2>
        </div>
        
        <div 
          ref={featuresTrackRef}
          className={`flex ${
            isTablet
              ? "flex-row gap-3 px-4 pb-2 pt-2 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-px-4 touch-pan-x w-full"
              : "flex-row gap-24 px-12 items-center h-full w-max"
          }`}
        >
          {villa.features.map((feature, i) => {
            const IconComponent = Icons[feature.icon];
            return (
              <div
                key={i}
                className={`feature-card group ${
                  isTablet
                    ? "w-[82vw] max-w-[300px] flex-shrink-0 snap-start bg-white/[0.03] border border-white/10 rounded-2xl p-4"
                    : "w-[400px] flex-shrink-0"
                }`}
              >
                <div className={`${isTablet ? "mb-5" : "mb-8"} text-light-brown group-hover:text-white transition-colors duration-500`}>
                  {IconComponent && <IconComponent className={isTablet ? "w-10 h-10" : "w-16 h-16"} />}
                </div>
                <h3 className={`${isTablet ? "text-xl mb-4 pb-4" : "text-3xl mb-6 pb-6"} font-bold uppercase border-b border-white/20 group-hover:border-white transition-colors duration-500`}>
                  {feature.title}
                </h3>
                <p className={`${isTablet ? "text-base leading-7" : "text-xl leading-relaxed"} text-milk/60 group-hover:text-milk/90 transition-colors duration-500`}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Specifications - Grid Scrub */}
      <section className="specs-section py-16 md:py-24 px-5 md:px-12 bg-milk">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-brown/10 border border-dark-brown/10">
            {Object.entries(villa.specifications).map(([key, value], i) => (
              <div key={i} className="spec-item bg-milk p-4 sm:p-5 md:p-12 flex flex-col justify-start gap-3 sm:gap-4 md:justify-between md:gap-0 min-h-[120px] sm:min-h-[140px] md:min-h-0 md:aspect-square hover:bg-white transition-colors duration-500">
                <span className="text-[0.7rem] sm:text-xs md:text-sm font-bold uppercase tracking-widest text-mid-brown">
                  {key.replace(/([A-Z])/g, " $1").trim()}
                </span>
                <span className="text-xl sm:text-2xl md:text-4xl font-bold text-dark-brown">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Floor Plans - Tabbed Interface */}
      {/* Floor Plans - Tabbed Interface */}
      <section id="floor-plans" className="floor-plans-section py-16 md:py-24 px-5 md:px-12 bg-dark-brown text-milk">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold uppercase mb-8 md:mb-12 text-center">Floor Plans</h2>

          {/* Floor Plan Display */}
          <div className="grid lg:grid-cols-5 gap-6 md:gap-8">
            {/* Left Column - Plan Details (2 cols) */}
            <div className="lg:col-span-2 flex flex-col justify-center space-y-4 md:space-y-6">
              <div className="floor-plan-item">
                {activePlan?.variant && (
                  <div className="mb-3 md:mb-4">
                    <span className="inline-block px-4 py-1 bg-light-brown/20 text-light-brown rounded-full text-xs font-bold uppercase tracking-wider">
                      {activePlan.variant} Facing
                    </span>
                  </div>
                )}
                
                {/* Facing Heading (Single) */}
                <div className="flex flex-col gap-2 mb-3">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase mb-2 md:mb-3 text-white">
                    {activePlan?.floor}
                  </h3>
                </div>
                
                <div className="flex items-center gap-4 mb-4 md:mb-6">
                  <span className="text-light-brown text-lg md:text-xl font-mono">
                    {activePlan?.sqft}
                  </span>
                </div>

                {activePlan?.description && (
                  <p className="text-white/80 text-sm sm:text-base mb-5 md:mb-6 leading-relaxed">
                    {activePlan.description}
                  </p>
                )}

                {/* Variant Selection List (Moved from Top Tabs) */}
                <div className="space-y-4 border-t border-white/20 pt-6">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-white/60 mb-2">
                    Select Layout
                  </h4>
                  <div className="flex flex-col gap-2.5 md:gap-3">
                    {hasMultiplePlansPerVariant ? (
                      // Detailed List (e.g. Aira: East - 1, East - 2, etc.)
                      villa.floorPlans.map((plan, i) => {
                        const variantPlans = villa.floorPlans.filter(p => p.variant === plan.variant);
                        const indexInVariant = variantPlans.indexOf(plan);
                        const suffix = indexInVariant + 1;

                        const baseLabel = `${plan.variant} Facing`;
                        const tabLabel = variantPlans.length > 1 ? `${baseLabel} - ${suffix}` : baseLabel;

                        return (
                          <button
                            key={i}
                            onClick={() => {
                              setActiveFloorIndex(i);
                              setActiveImageIndex(0);
                            }}
                            className={`w-full px-4 md:px-6 py-3 md:py-4 rounded-xl font-bold text-xs md:text-sm uppercase tracking-wide transition-all duration-300 border text-left flex justify-between items-center ${
                              activeFloorIndex === i
                                ? "bg-white text-dark-brown border-white shadow-lg"
                                : "bg-transparent text-white/70 border-white/20 hover:bg-white/10 hover:text-white hover:border-white/40"
                            }`}
                          >
                            <span>{tabLabel}</span>
                            {activeFloorIndex === i && (
                              <span className="w-2 h-2 rounded-full bg-dark-brown" />
                            )}
                          </button>
                        );
                      })
                    ) : (
                      // Simple List (e.g. Arna: East, West)
                      uniqueVariants.map((variant, i) => {
                        const planIndex = villa.floorPlans.findIndex(p => p.variant === variant);
                        const isActive = villa.floorPlans[activeFloorIndex].variant === variant;
                        const tabLabel = `${variant} Facing`;

                        return (
                          <button
                            key={i}
                            onClick={() => {
                              setActiveFloorIndex(planIndex);
                              setActiveImageIndex(0);
                            }}
                            className={`w-full px-4 md:px-6 py-3 md:py-4 rounded-xl font-bold text-xs md:text-sm uppercase tracking-wide transition-all duration-300 border text-left flex justify-between items-center ${
                              isActive
                                ? "bg-white text-dark-brown border-white shadow-lg"
                                : "bg-transparent text-white/70 border-white/20 hover:bg-white/10 hover:text-white hover:border-white/40"
                            }`}
                          >
                            <span>{tabLabel}</span>
                            {isActive && (
                              <span className="w-2 h-2 rounded-full bg-dark-brown" />
                            )}
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Floor Plan Image Carousel (3 cols) */}
            <div className="lg:col-span-3 floor-plan-item flex flex-col gap-4 md:gap-6">
              <div className="bg-black/20 rounded-2xl overflow-hidden border border-white/10 relative group aspect-[4/3] lg:aspect-auto lg:h-[560px]">
                <div 
                   className="absolute inset-0 flex items-center justify-center p-4 md:p-8 cursor-zoom-in"
                   onClick={() => setIsModalOpen(true)}
                >
                  {(() => {
                    const currentPlan = villa.floorPlans[activeFloorIndex];
                    const images = Array.isArray(currentPlan.images) ? currentPlan.images : [{ label: currentPlan.floor, image: currentPlan.image }];
                    const currentImage = images[activeImageIndex] || images[0];
                    
                    return (
                      <FloorPlanImage
                        key={`${activeFloorIndex}-${activeImageIndex}`}
                        src={currentImage.image}
                        alt={`${currentPlan.variant ? currentPlan.variant + ' - ' : ''}${currentImage.label || currentPlan.floor} – 5BHK Triplex Villa Floor Plan In Tukkuguda – AarunyaVillas`}
                        className="w-full h-full object-contain animate-fade-in"
                        sizes="(max-width: 1024px) 90vw, 60vw"
                      />
                    );
                  })()}
                </div>

                {/* Floor Label Overlay */}
                <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-black/60 backdrop-blur-md px-3 md:px-4 py-2 rounded-lg border border-white/10">
                  <span className="text-white font-mono text-xs">
                    {(() => {
                      const currentPlan = villa.floorPlans[activeFloorIndex];
                      const images = Array.isArray(currentPlan.images) ? currentPlan.images : [{ label: currentPlan.floor }];
                      return images[activeImageIndex]?.label || currentPlan.floor;
                    })()}
                  </span>
                </div>

                {/* Plan Counter */}
                <div className="absolute top-4 right-4 md:top-6 md:right-6 bg-black/60 backdrop-blur-md px-3 md:px-4 py-2 rounded-lg border border-white/10">
                  <span className="text-white font-mono text-xs">
                    {(() => {
                      const currentPlan = villa.floorPlans[activeFloorIndex];
                      const images = Array.isArray(currentPlan.images) ? currentPlan.images : [currentPlan.image];
                      return `${activeImageIndex + 1} OF ${images.length}`;
                    })()}
                  </span>
                </div>
              </div>

              {/* Levels Selection (Below Image) */}
              <div className="flex flex-wrap gap-3 md:gap-4 justify-center">
                {(() => {
                  const currentPlan = villa.floorPlans[activeFloorIndex];
                  const images = Array.isArray(currentPlan.images) ? currentPlan.images : [{ label: currentPlan.floor, image: currentPlan.image }];
                  
                  return images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-24 h-20 md:w-28 md:h-24 rounded-xl overflow-hidden border-2 transition-all duration-300 group ${
                        activeImageIndex === idx
                          ? "border-light-brown scale-105 shadow-xl"
                          : "border-white/20 hover:border-white/50"
                      }`}
                    >
                      <FloorPlanImage
                        variant="thumb"
                        src={img.image}
                        alt={`${img.label} – 5BHK Triplex Villa Floor Plan In Tukkuguda – AarunyaVillas`}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className={`absolute inset-0 flex flex-col items-center justify-center gap-1 transition-colors duration-300 ${
                         activeImageIndex === idx ? "bg-black/20" : "bg-black/60 group-hover:bg-black/50"
                      }`}>
                        <span className="text-lg font-bold uppercase text-white drop-shadow-md">
                           {img.label.split(' ')[0]}
                        </span>
                        <span className="text-[0.65rem] opacity-90 uppercase tracking-widest text-white/90 drop-shadow-md">
                           {img.label.split(' ').slice(1).join(' ') || 'Floor'}
                        </span>
                      </div>
                    </button>
                  ));
                })()}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Villa Typologies Section */}
      <section className="py-16 md:py-24 px-5 md:px-12 bg-milk">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold uppercase text-dark-brown mb-2 md:mb-3">
              Villa Typologies
            </h2>
            <p className="text-mid-brown text-base md:text-lg tracking-wide">
              Three expressions of thoughtful living
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-dark-brown/10 border border-dark-brown/10">
            {[
              { id: "the-aira", name: "AIRA" },
              { id: "the-arna", name: "ARNA" },
              { id: "the-aura", name: "AURA" },
            ].map(({ id, name }) => {
              const v = villaDetails[id];
              const isActive = id === villaId;
              return (
                <button
                  key={id}
                  onClick={() => navigate(`/villa/${id}`)}
                  className={`group relative p-6 md:p-12 flex flex-col justify-between text-left transition-colors duration-500 ${
                    isActive
                      ? "bg-dark-brown text-milk"
                      : "bg-milk text-dark-brown hover:bg-dark-brown/5"
                  }`}
                >
                  <div>
                    <span className={`text-[0.7rem] md:text-xs font-bold uppercase tracking-widest mb-4 md:mb-6 block ${isActive ? "text-light-brown" : "text-mid-brown"}`}>
                      {v.plotSize} &bull; {v.sqft}
                    </span>
                    <h3 className="text-4xl md:text-6xl font-bold uppercase leading-none mb-4 md:mb-6">
                      {name}
                    </h3>
                    <p className={`text-sm md:text-base leading-relaxed ${isActive ? "text-milk/70" : "text-dark-brown/60"}`}>
                      {v.tagline}
                    </p>
                  </div>
                  <div className={`mt-6 md:mt-10 flex items-center gap-3 text-xs md:text-sm font-bold uppercase tracking-widest transition-colors duration-300 ${isActive ? "text-light-brown" : "text-mid-brown group-hover:text-dark-brown"}`}>
                    <span>View Villa</span>
                    <span className="text-lg">›››</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <LocationFooterSection />

      {/* Image Modal */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center animate-fade-in p-4 md:p-8"
        >
          <button 
            className="absolute top-6 right-6 z-[110] text-white hover:text-light-brown transition-colors bg-black/50 p-2 rounded-full border border-white/10"
            onClick={() => setIsModalOpen(false)}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          
          <div className="w-full h-full flex flex-col items-center justify-center gap-8">
            {/* Main Active Image */}
            <div className="relative w-full flex-1 flex items-center justify-center overflow-hidden">
               {(() => {
                const currentPlan = villa.floorPlans[activeFloorIndex];
                const images = Array.isArray(currentPlan.images) ? currentPlan.images : [{ label: currentPlan.floor, image: currentPlan.image }];
                const currentImage = images[activeImageIndex];

                return (
                  <FloorPlanImage
                    key={activeImageIndex}
                    src={currentImage.image}
                    alt={`${currentImage.label || currentPlan.floor} – 5BHK Triplex Villa Floor Plan In Tukkuguda – AarunyaVillas`}
                    className="max-w-full max-h-full object-contain drop-shadow-2xl animate-fade-in"
                    sizes="100vw"
                  />
                );
              })()}
            </div>

            {/* Thumbnail Navigation */}
            <div className="flex flex-wrap gap-4 justify-center z-[110]">
              {(() => {
                const currentPlan = villa.floorPlans[activeFloorIndex];
                const images = Array.isArray(currentPlan.images) ? currentPlan.images : [{ label: currentPlan.floor, image: currentPlan.image }];
                
                return images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveImageIndex(idx);
                    }}
                    className={`relative w-24 h-20 md:w-32 md:h-24 rounded-xl overflow-hidden border-2 transition-all duration-300 group ${
                      activeImageIndex === idx 
                        ? "border-light-brown scale-105 shadow-xl" 
                        : "border-white/20 hover:border-white/50 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <FloorPlanImage
                      variant="thumb"
                      src={img.image}
                      alt={`${img.label} – 5BHK Triplex Villa Floor Plan In Tukkuguda – AarunyaVillas`}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 flex flex-col items-center justify-center gap-1 transition-colors duration-300 ${
                       activeImageIndex === idx ? "bg-black/20" : "bg-black/60 group-hover:bg-black/40"
                    }`}>
                      <span className="text-xs md:text-sm font-bold uppercase text-white drop-shadow-md text-center px-1">
                         {img.label}
                      </span>
                    </div>
                  </button>
                ));
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VillaDetail;
