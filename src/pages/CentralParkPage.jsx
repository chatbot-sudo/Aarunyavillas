import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import NavBar from "../components/NavBar";
import LocationFooterSection from "../sections/LocationFooterSection";
import { SplitText } from "gsap/all";
import { Icons } from "../components/Icons";
import useSeo from "../hooks/useSeo";
import { SEO } from "../constants/seo";

gsap.registerPlugin(ScrollTrigger);

const CentralParkPage = () => {
  useSeo(SEO.centralPark);

  const containerRef = useRef(null);


  const centralParkAmenities = [
    { title: "Lagoon Walkways", icon: "Waves" },
    { title: "Sun Deck", icon: "Sun" },
    { title: "Arch Bridge", icon: "Tent" },
    { title: "Meditation Lawn", icon: "Leaf" },
    { title: "Jogging Trail", icon: "Move" },
    { title: "Yoga Zones", icon: "PersonStanding" },
    { title: "Nature Seating", icon: "Home" },
    { title: "Kids Nature Play", icon: "Sparkles" },
    { title: "Open Event Lawn", icon: "Maximize" },
    { title: "Scenic Corners", icon: "Palette" },
  ];

  // const seasonalMoments = [
  //   {
  //     season: "Spring",
  //     title: "Fresh Mornings & New Energy",
  //     description:
  //       "As Hyderabad eases into pleasant mornings, Central Park comes alive with walks, light workouts, and open-air gatherings. Landscaped greens and shaded paths make every start to the day feel calm and intentional.",
  //     withBottomPadding: true,
  //   },
  //   {
  //     season: "Summer",
  //     title: "Shaded Retreats & Evenings Outdoors",
  //     description:
  //       "In warmer months, tree cover, seating decks, and breezy lounge zones create comfortable pockets through the day. Sunset becomes the highlight, with residents gathering for relaxed conversations and family time.",
  //     withBottomPadding: true,
  //   },
  //   {
  //     season: "Monsoon",
  //     title: "Rain-Kissed Greens & Quiet Walks",
  //     description:
  //       "During the rains, the park feels richer and more vibrant. Water-edge views, refreshed lawns, and softened light create a restorative environment that invites slower, mindful movement.",
  //     withBottomPadding: true,
  //   },
  //   {
  //     season: "Winter",
  //     title: "Crisp Air & Community Moments",
  //     description:
  //       "Cooler evenings turn Central Park into a social heart within Aarunya. From kids at play to residents on leisurely strolls, the space supports daily routines and meaningful connections.",
  //     withBottomPadding: true,
  //   },
  //   {
  //     season: "Every Day",
  //     title: "The Living Core of Aarunya",
  //     description:
  //       "More than a landscape feature, this park is where wellness, leisure, and neighborhood life come together. It is designed to remain relevant through every season and every stage of daily life in Hyderabad.",
  //     withBottomPadding: false,
  //   },
  // ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useGSAP(
    () => {
      // Hero Title Animation
      const titleSplit = SplitText.create(".hero-title", {
        type: "chars",
      });

      gsap.from(titleSplit.chars, {
        yPercent: 100,
        stagger: 0.05,
        duration: 1.5,
        ease: "power4.out",
        delay: 0.2,
      });

      // Intro Text Reveal
      gsap.from(".intro-text", {
        scrollTrigger: {
          trigger: ".intro-section",
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      });

      // Stats Counter Animation
      gsap.from(".stat-item", {
        scrollTrigger: {
          trigger: ".stats-section",
          start: "top 70%",
        },
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
      });

      // Activities Horizontal Scroll
      const activitySections = gsap.utils.toArray(".activity-panel");
      gsap.to(activitySections, {
        xPercent: -100 * (activitySections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: ".activities-scroll-section",
          pin: true,
          scrub: 1,
          snap: 1 / (activitySections.length - 1),
          end: () =>
            "+=" +
            document.querySelector(".activities-scroll-section").offsetWidth *
              2,
        },
      });

      // Timeline Scroll Animation
      gsap.from(".timeline-item", {
        scrollTrigger: {
          trigger: ".timeline-section",
          start: "top 60%",
        },
        x: -100,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <main
      ref={containerRef}
      className="w-full bg-white min-h-screen overflow-hidden"
    >
      <NavBar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&h=1080&fit=crop"
            alt="Central Park At AarunyaVillas – Gated Community Villas In Tukkuguda"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-main-bg"></div>
        </div>

        <div className="relative z-10 w-full px-4 flex flex-col items-center">
          {/* SEO H1 — keywords for crawlers; decorative headline stays below. */}
          <h1 className="sr-only">
            Central Park — Gated Community 5BHK Triplex Villas In Tukkuguda
          </h1>
          <div className="hero-title text-[12vw] leading-[0.8] font-bold text-milk uppercase tracking-tighter mix-blend-overlay whitespace-nowrap text-center">
            BIOPHILIC Park
          </div>
          <p className="text-lg md:text-xl text-milk font-light mt-8 opacity-90 leading-relaxed max-w-4xl text-center">
            A life Rooted in Nature, spread across 4 acres at the heart of Aarunya Villas.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section bg-emerald-900 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* <div className="stat-item text-center">
              <div className="text-5xl md:text-6xl font-bold mb-2">4</div>
              <div className="text-sm md:text-base uppercase tracking-wider opacity-80">
                Acres
              </div>
            </div> */}
            {/* <div className="stat-item text-center">
              <div className="text-5xl md:text-6xl font-bold mb-2">42M</div>
              <div className="text-sm md:text-base uppercase tracking-wider opacity-80">
                Annual Visitors
              </div>
            </div>
            <div className="stat-item text-center">
              <div className="text-5xl md:text-6xl font-bold mb-2">1857</div>
              <div className="text-sm md:text-base uppercase tracking-wider opacity-80">
                Established
              </div>
            </div>
            <div className="stat-item text-center">
              <div className="text-5xl md:text-6xl font-bold mb-2">230+</div>
              <div className="text-sm md:text-base uppercase tracking-wider opacity-80">
                Bird Species
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="intro-section bg-white text-dark-brown py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <p className="intro-text text-2xl md:text-4xl font-light leading-relaxed">
            <span className="block">The Eloquence of Space</span>
            <span className="block">A meditation lawn for stillness.</span>
            <span className="block">Courts for play and movement.</span>
            <span className="block">Spaces where children wander and discover</span>
            <span className="block">A quite deck, where time slows down, just enough.</span>
          </p>
        </div>
      </section>


      {/* Amenities Grid Section */}
      <section className="bg-milk py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold uppercase text-dark-brown mb-3">
              Central Park Amenities
            </h2>
            <p className="text-mid-brown text-lg">
              Crafted spaces for leisure, wellness, and outdoor connection
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {centralParkAmenities.map((item) => {
              const Icon = Icons[item.icon];
              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center gap-3 p-6 bg-white rounded-2xl border border-dark-brown/10 hover:border-mid-brown/40 hover:shadow-md transition-all duration-300 text-center group"
                >
                  {Icon && (
                    <Icon className="w-10 h-10 text-mid-brown group-hover:scale-110 transition-transform duration-300" />
                  )}
                  <span className="text-sm font-semibold text-dark-brown uppercase tracking-wide leading-tight">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Activities Horizontal Scroll Section */}
      <section className="activities-scroll-section h-screen bg-emerald-950 overflow-hidden flex items-center">
        <div className="flex h-full w-[400vw] md:w-[300vw]">
          {/* Panel 1: Boating */}
          <div className="activity-panel w-screen h-full flex relative">
            <div className="w-full md:w-1/2 h-full bg-emerald-900 flex items-center justify-center p-12 md:p-24">
              <div className="text-white max-w-xl">
                <h2 className="text-[10vw] md:text-[5vw] leading-none font-bold opacity-20 mb-8">
                  01
                </h2>
                <h3 className="text-4xl md:text-6xl font-bold uppercase mb-6">
                  Lagoon-Style Ameneties
                </h3>
                <p className="text-xl opacity-80 leading-relaxed">
                  A Serene expanse of water designed ot slow down the pace of life.
                  Where every moment feels like a quite escape into nature.
                </p>
              </div>
            </div>
            <div className="hidden md:block w-1/2 h-full relative">
              <img
                src="https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1200&h=1200&fit=crop"
                className="w-full h-full object-cover"
                alt="Lagoon At Central Park – Gated Community Villas In Tukkuguda"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          </div>

          {/* Panel 2: Sun Deck */}
          <div className="activity-panel w-screen h-full flex relative">
            <div className="w-full md:w-1/2 h-full bg-emerald-700 flex items-center justify-center p-12 md:p-24">
              <div className="text-white max-w-xl">
                <h2 className="text-[10vw] md:text-[5vw] leading-none font-bold opacity-20 mb-8">
                  02
                </h2>
                <h3 className="text-4xl md:text-6xl font-bold uppercase mb-6">
                  Sun Deck
                </h3>
                <p className="text-xl opacity-80 leading-relaxed">
                  A space that captures the warmth of every golden hour. Perfect for unwinding as the day fades away.
                </p>
              </div>
            </div>
            <div className="hidden md:block w-1/2 h-full relative">
              <img
                src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&h=1200&fit=crop"
                className="w-full h-full object-cover"
                alt="Sun Deck In Central Park – Villas In Tukkuguda"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          </div>

          {/* Panel 3: Arch Bridge */}
          <div className="activity-panel w-screen h-full flex relative">
            <div className="w-full md:w-1/2 h-full bg-emerald-600 flex items-center justify-center p-12 md:p-24">
              <div className="text-white max-w-xl">
                <h2 className="text-[10vw] md:text-[5vw] leading-none font-bold opacity-20 mb-8">
                  03
                </h2>
                <h3 className="text-4xl md:text-6xl font-bold uppercase mb-6">
                  Arch Bridge
                </h3>
                <p className="text-xl opacity-80 leading-relaxed">
                  A graceful connection that brings spaces and moments together. 
                  Framed by views that make every crossing worth pausing for.
                </p>
              </div>
            </div>
            <div className="hidden md:block w-1/2 h-full relative">
              <img
                src="https://images.unsplash.com/photo-1724086436185-fefc79ae8709?w=1200&h=1200&fit=crop"
                className="w-full h-full object-cover"
                alt="Arch Bridge In Central Park – Villas In Tukkuguda"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal Experiences Section */}
      {/* <section className="timeline-section bg-white text-dark-brown py-20 md:py-32">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <h2 className="text-5xl md:text-7xl font-bold text-center mb-20">
            Aarunya Central Park, All Year
          </h2>

          <div className="space-y-12">
            {seasonalMoments.map((moment) => (
              <div key={moment.season} className="timeline-item flex gap-8 items-start">
                <div className="flex-shrink-0 w-32 text-4xl font-bold text-emerald-600">
                  {moment.season}
                </div>
                <div
                  className={`flex-1 border-l-4 border-emerald-500 pl-8 ${
                    moment.withBottomPadding ? "pb-12" : ""
                  }`}
                >
                  <h3 className="text-2xl font-bold mb-2">{moment.title}</h3>
                  <p className="text-gray-600 text-lg">{moment.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <LocationFooterSection />
    </main>
  );
};

export default CentralParkPage;
