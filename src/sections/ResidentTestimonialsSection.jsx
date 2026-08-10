import { useRef } from "react";
import { residentTestimonials } from "../constants";

const ResidentTestimonialsSection = () => {
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = 400; // Adjust based on card width
      if (direction === "left") {
        current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <section id="testimonials" className="relative w-full py-20 bg-milk overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <h2 className="text-dark-brown text-lg font-bold uppercase tracking-widest mb-2">Testimonials</h2>
          <h2 className="text-4xl md:text-6xl font-bold text-dark-brown uppercase leading-tight">
            What Our <span className="text-light-brown">Residents</span> Say
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative group">
          {/* Left Arrow */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white/80 hover:bg-white text-dark-brown p-3 rounded-full shadow-lg backdrop-blur-sm transition-all focus:outline-none hidden md:block"
            aria-label="Previous testimonial"
          >
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {/* Scrollable Area */}
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {residentTestimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex-none w-[85vw] md:w-[400px] snap-center"
              >
                <div className="relative h-[500px] w-full rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(45,80,22,0.12)] border border-[#e8ddca] bg-gradient-to-br from-[#faf3e8] via-[#f3ead7] to-[#e8ddca] group/card transition-shadow duration-500 hover:shadow-[0_14px_50px_rgba(45,80,22,0.18)]">
                  {/* Large decorative quote mark in background */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    className="absolute -top-6 -right-4 w-56 h-56 text-light-brown/15 pointer-events-none"
                    aria-hidden
                  >
                    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
                  </svg>

                  <div className="relative z-10 p-8 md:p-10 flex flex-col justify-between h-full">
                    {/* Foreground quote icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      className="w-10 h-10 text-light-brown"
                      aria-hidden
                    >
                      <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
                    </svg>

                    <p className="text-dark-brown/90 text-base md:text-lg leading-relaxed font-paragraph italic">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>

                    <div className="border-t border-dark-brown/15 pt-5">
                      <h3 className="text-dark-brown font-bold text-lg">{testimonial.name}</h3>
                      <p className="text-mid-brown text-xs uppercase tracking-[0.25em] mt-1">{testimonial.designation}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white/80 hover:bg-white text-dark-brown p-3 rounded-full shadow-lg backdrop-blur-sm transition-all focus:outline-none hidden md:block"
            aria-label="Next testimonial"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
        
        {/* Mobile Swipe Hint or Dots could go here, but native scroll is usually enough */}
        <div className="mt-8 flex justify-center gap-2 md:hidden">
             {/* Simple play instruction or indicators could help, but kept clean for now */}
             <span className="text-dark-brown/50 text-sm">Swipe to explore</span>
        </div>
      </div>
    </section>
  );
};

export default ResidentTestimonialsSection;
