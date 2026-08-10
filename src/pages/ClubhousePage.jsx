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

const ClubhousePage = () => {
  useSeo(SEO.clubhouse);

  const containerRef = useRef(null);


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

      // Amenities Horizontal Scroll
      const sections = gsap.utils.toArray(".amenity-panel");
      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: ".amenities-scroll-section",
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: () =>
            "+=" +
            document.querySelector(".amenities-scroll-section").offsetWidth,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <main
      ref={containerRef}
      className="w-full bg-main-bg min-h-screen overflow-hidden"
    >
      <NavBar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&h=1080&fit=crop"
            alt="Clubhouse At AarunyaVillas – 5BHK Triplex Villas In Tukkuguda"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-main-bg"></div>
        </div>

        <div className="relative z-10 w-full px-4 text-center flex flex-col items-center">
          {/* SEO H1 — visually hidden; page hero is an image-led design. */}
          <h1 className="sr-only">
            Premium Clubhouse At AarunyaVillas — 5BHK Triplex Villas In Tukkuguda
          </h1>
          {/* <h1 className="hero-title max-w-full mx-auto text-[12vw] leading-[0.9] font-bold text-milk uppercase tracking-tighter mix-blend-overlay whitespace-nowrap break-words text-center">
            <span className="block">A Life of </span>
            <span className="block">Quiet </span>
            <span className="block">Indulgence</span>
          </h1> */}
          {/* <p className="text-lg md:text-xl text-milk font-light mt-8 opacity-90 leading-relaxed max-w-4xl mx-auto">
            The Aarunya Club does not announce itself. It unfolds as a graceful extension of your private
            world, held within 50,000 square feet of biophilic design, created exclusively for Aarunya
            residents. Here, indulgence is felt not in grandeur, but in the pause between moments. In the
            stillness of the yoga room at dawn. In the sound of children in the pool. In the quiet pleasure
            of a library that asks nothing of you.
          </p> */}
        </div>
      </section>

      {/* Amenities Grid Section */}
      <section className="bg-milk py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold uppercase text-dark-brown mb-3">
              Our Amenities
            </h2>
            <p className="text-mid-brown text-lg">Everything you need, under one roof</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
            {[
              {
                title: "Banquet Hall",
                icon: "UtensilsCrossed",
                line1: "A refined setting designed to host life's grand celebrations.",
                line2: "Spacious, elegant, and crafted for memorable gatherings.",
              },
              {
                title: "Gym",
                icon: "Dumbbell",
                line1: "A well-equipped space to support your fitness goals daily.",
                line2: "Where discipline meets a thoughtfully designed environment.",
              },
              {
                title: "Convenience Store",
                icon: "ShoppingBag",
                line1: "Everyday essentials, just a few steps away.",
                line2: "Effortless living with everything within easy reach.",
              },
              {
                title: "Crèche",
                icon: "Baby",
                line1: "A safe, nurturing space for your little ones to grow and learn.",
                line2: "Designed with care so that you can have complete peace of mind.",
              },
              {
                title: "Zumba / Pilates Hall",
                icon: "Music",
                line1: "A vibrant space that keeps your energy in motion.",
                line2: "Perfectly suited for movement, rhythm, and mindful workouts.",
              },
              {
                title: "Indoor Games",
                icon: "Sparkles",
                line1: "A place to unwind, compete, and connect.",
                line2: "Thoughtfully curated for recreation across all ages.",
              },
              {
                title: "Guest Rooms",
                icon: "BedDouble",
                line1: "Extend your hospitality without compromise.",
                line2: "Comfortable, private spaces for your visiting guests.",
              },
              {
                title: "Badminton Courts",
                icon: "Shuffle",
                line1: "Designed for both casual rallies and serious play.",
                line2: "A dynamic space that keeps you active and engaged.",
              },
              {
                title: "Hobby Room",
                icon: "Palette",
                line1: "A quiet corner to explore your passions.",
                line2: "Where creativity finds space to flourish.",
              },
              {
                title: "Pickleball",
                icon: "Move",
                line1: "Fast-paced, social, and engaging.",
                line2: "A modern sports space that brings people together.",
              },
              {
                title: "Party Lounge",
                icon: "PartyPopper",
                line1: "An exclusive setting for intimate celebrations.",
                line2: "Where every gathering feels elevated and personal.",
              },
              {
                title: "Yoga Room",
                icon: "PersonStanding",
                line1: "A calming space for balance and mindfulness.",
                line2: "Designed to help you reconnect with yourself.",
              },
              {
                title: "Coffee Shop",
                icon: "ChefHat",
                line1: "A cozy retreat within your community.",
                line2: "Perfect for conversations, pauses, and quiet moments.",
              },
              {
                title: "Salon & Spa",
                icon: "Sparkles",
                line1: "Indulgence and self-care, just downstairs.",
                line2: "Rejuvenate your senses without stepping out.",
              },
              {
                title: "Swimming Pool",
                icon: "Waves",
                line1: "A serene escape that blends leisure with luxury.",
                line2: "Whether for a refreshing dip or quiet relaxation.",
              },
            ].map((item, idx) => {
              const Icon = Icons[item.icon];
              return (
                <div
                  key={item.title}
                  className="amenity-card group relative flex flex-col items-start gap-4 p-6 md:p-7 rounded-2xl border border-[#e8ddca] bg-gradient-to-br from-[#fdf8ec] via-white to-[#f3ead7] hover:border-light-brown/60 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(45,80,22,0.13)] transition-all duration-500 overflow-hidden"
                >
                  {/* Numbered index */}
                  <span className="absolute top-4 right-5 text-light-brown/45 text-[11px] font-mono tracking-[0.2em]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  {/* Decorative corner ornament */}
                  <span
                    aria-hidden
                    className="absolute -bottom-12 -right-12 w-32 h-32 rounded-full bg-light-brown/0 group-hover:bg-light-brown/10 transition-colors duration-700 pointer-events-none"
                  />

                  {/* Icon in framed container */}
                  <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-white/90 border border-[#e8ddca] group-hover:bg-light-brown/15 group-hover:border-light-brown/50 group-hover:rotate-6 transition-all duration-500">
                    {Icon && (
                      <Icon className="w-5 h-5 text-mid-brown group-hover:text-dark-brown transition-colors duration-500" />
                    )}
                  </div>

                  {/* Title + animated underline */}
                  <div className="relative z-10 flex flex-col gap-2">
                    <h3 className="text-base md:text-lg font-bold text-dark-brown uppercase tracking-wide leading-tight">
                      {item.title}
                    </h3>
                    <span className="block h-px bg-light-brown w-8 group-hover:w-14 transition-all duration-500" />
                  </div>

                  <p className="relative z-10 text-sm text-dark-brown/85 leading-relaxed font-paragraph">
                    {item.line1}
                  </p>
                  <p className="relative z-10 text-sm text-mid-brown italic leading-relaxed font-paragraph border-t border-[#e8ddca] pt-3 mt-auto">
                    {item.line2}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Amenities Horizontal Scroll Section */}
      <section className="amenities-scroll-section h-screen bg-dark-brown overflow-hidden flex items-center">
        <div className="flex h-full w-[400vw] md:w-[300vw]">
          {" "}
          {/* Width depends on number of panels */}
          {/* Panel 1: Gym */}
          <div className="amenity-panel w-screen h-full flex relative">
            <div className="w-full md:w-1/2 h-full bg-main-bg flex items-center justify-center p-12 md:p-24">
              <div className="text-milk max-w-xl">
                <h2 className="text-[10vw] md:text-[5vw] leading-none font-bold opacity-20 mb-8">
                  01
                </h2>
                <h3 className="text-4xl md:text-6xl font-bold uppercase mb-6">
                  Gymnasium
                </h3>
                <p className="text-xl opacity-80 leading-relaxed">
                  State-of-the-art equipment for your fitness journey. Panoramic
                  views while you workout.
                </p>
              </div>
            </div>
            <div className="hidden md:block w-1/2 h-full relative">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=1200&fit=crop"
                className="w-full h-full object-cover"
                alt="Clubhouse Amenities – Gated Community Villas In Tukkuguda"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          </div>
          {/* Panel 2: Yoga */}
          <div className="amenity-panel w-screen h-full flex relative">
            <div className="w-full md:w-1/2 h-full bg-light-brown flex items-center justify-center p-12 md:p-24">
              <div className="text-milk max-w-xl">
                <h2 className="text-[10vw] md:text-[5vw] leading-none font-bold opacity-20 mb-8">
                  02
                </h2>
                <h3 className="text-4xl md:text-6xl font-bold uppercase mb-6">
                  Yoga & Meditation
                </h3>
                <p className="text-xl opacity-80 leading-relaxed">
                  Find your inner peace in our dedicated silent zones. Designed
                  for tranquility and mindfulness.
                </p>
              </div>
            </div>
            <div className="hidden md:block w-1/2 h-full relative">
              <img
                src="https://images.unsplash.com/photo-1588286840104-8957b019727f?w=1200&h=1200&fit=crop"
                className="w-full h-full object-cover"
                alt="Yoga & Meditation At Clubhouse – Gated Community Villas In Tukkuguda"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          </div>
          {/* Panel 3: Kids Area */}
          <div className="amenity-panel w-screen h-full flex relative">
            <div className="w-full md:w-1/2 h-full bg-milk flex items-center justify-center p-12 md:p-24">
              <div className="text-dark-brown max-w-xl">
                <h2 className="text-[10vw] md:text-[5vw] leading-none font-bold opacity-20 mb-8">
                  03
                </h2>
                <h3 className="text-4xl md:text-6xl font-bold uppercase mb-6">
                  Kids Play Area
                </h3>
                <p className="text-xl opacity-80 leading-relaxed">
                  Safe, engaging, and fun. A colorful world for your little ones
                  to explore and make friends.
                </p>
              </div>
            </div>
            <div className="hidden md:block w-1/2 h-full relative">
              <img
                src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=1200&h=1200&fit=crop"
                className="w-full h-full object-cover"
                alt="Kids Play Area At Clubhouse – Gated Community Villas In Tukkuguda"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          </div>
        </div>
      </section>

      <LocationFooterSection />
    </main>
  );
};

export default ClubhousePage;
