import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const ClubAmenitiesSection = () => {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          end: "bottom 80%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".clubhouse-title", {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      })
        .from(
          ".clubhouse-desc",
          {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .from(
          ".amenity-card",
          {
            y: 100,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: "power2.out",
          },
          "-=0.6"
        );
    },
    { scope: containerRef }
  );

  const amenities = [
    { title: "Gym", line1: "A well-equipped space to support your fitness goals daily.", line2: "Where discipline meets a thoughtfully designed environment.", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop" },
    { title: "Swimming Pool", line1: "A serene escape that blends leisure with luxury.", line2: "Whether for a refreshing dip or quiet relaxation.", image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&h=600&fit=crop" },
    { title: "Banquet Hall", line1: "A refined setting designed to host life's grand celebrations.", line2: "Spacious, elegant, and crafted for memorable gatherings.", image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&h=600&fit=crop" },
    { title: "Convenience Store", line1: "Everyday essentials, just a few steps away.", line2: "Effortless living with everything within easy reach.", image: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&h=600&fit=crop" },
    { title: "Creche", line1: "A safe, nurturing space for your little ones to grow and learn.", line2: "Designed with care so that you can have complete peace of mind." },
    { title: "Zumba / Pilates Hall", line1: "A vibrant space that keeps your energy in motion.", line2: "Perfectly suited for movement, rhythm, and mindful workouts." },
    { title: "Indoor Games", line1: "A place to unwind, compete, and connect.", line2: "Thoughtfully curated for recreation across all ages." },
    { title: "Guest Rooms", line1: "Extend your hospitality without compromise.", line2: "Comfortable, private spaces for your visiting guests." },
    { title: "Badminton Courts", line1: "Designed for both casual rallies and serious play.", line2: "A dynamic space that keeps you active and engaged." },
    { title: "Hobby Room", line1: "A quiet corner to explore your passions.", line2: "Where creativity finds space to flourish." },
    { title: "Pickleball", line1: "Fast-paced, social, and engaging.", line2: "A modern sports space that brings people together." },
    { title: "Party Lounge", line1: "An exclusive setting for intimate celebrations.", line2: "Where every gathering feels elevated and personal." },
    { title: "Yoga Room", line1: "A calming space for balance and mindfulness.", line2: "Designed to help you reconnect with yourself." },
    { title: "Coffee Shop", line1: "A cozy retreat within your community.", line2: "Perfect for conversations, pauses, and quiet moments." },
    { title: "Salon & Spa", line1: "Indulgence and self-care, just downstairs.", line2: "Rejuvenate your senses without stepping out." },
  ];

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen bg-dark-brown text-milk py-20 px-4 sm:px-6 md:px-12 overflow-hidden flex flex-col justify-center items-center"
    >
      {/* Background Elements */}
      {/* Background Image with Mask */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&h=1080&fit=crop"
          alt="Clubhouse At AarunyaVillas – 5BHK Triplex Villas In Tukkuguda"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col items-center">
        <h2 className="clubhouse-title text-5xl md:text-7xl lg:text-8xl font-bold uppercase text-center mb-6 tracking-tight">
          Club Aarunya
        </h2>
        <p className="clubhouse-desc text-lg md:text-xl text-center max-w-4xl mb-16 opacity-80 font-light leading-relaxed">
          At Aarunya Villas, luxury is felt in the pause between moments. Within the heart of this biophilic villa community, a 50,000 sq. ft. clubhouse unfolds, not as a monument to grandeur, but as a graceful extension of your own private sanctuary.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 w-full mb-16">
          {amenities.slice(0, 3).map((item, index) => (
            <div
              key={index}
              className="amenity-card group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer"
            >
              <img
                src={item.image}
                alt={
                  item.title === "Swimming Pool"
                    ? "Swimming Pool At AarunyaVillas Gated Community Tukkuguda"
                    : `${item.title} – Clubhouse Amenities – Gated Community Villas In Tukkuguda`
                }
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/70 group-hover:bg-black/75 transition-colors duration-300" />
              <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-bold uppercase tracking-wider mb-3">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base opacity-80 leading-relaxed font-paragraph">
                  {item.line1}
                </p>
                <p className="text-sm md:text-base opacity-60 leading-relaxed font-paragraph mt-1">
                  {item.line2}
                </p>
              </div>
            </div>
          ))}
        </div>

        <Link to="/clubhouse" className="cta-button group relative inline-flex items-center gap-4 px-8 py-4 bg-light-brown text-dark-brown rounded-full overflow-hidden transition-all hover:bg-milk hover:scale-105">
          <span className="relative z-10 font-bold uppercase tracking-widest text-sm sm:text-base">
            Explore Amenities
          </span>
          <span className="relative z-10 text-xl group-hover:translate-x-1 transition-transform duration-300">
            →
          </span>
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        </Link>
      </div>
    </section>
  );
};

export default ClubAmenitiesSection;
