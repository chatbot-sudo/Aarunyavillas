import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import gsap from "gsap";

const AarunyaVisionSection = () => {
  useGSAP(() => {
    const trigger = ".aarunya-vision-section";

    const headingSplit = SplitText.create(".vision-heading", { type: "words" });
    const paraSplit = SplitText.create(".vision-body p", {
      type: "lines",
      linesClass: "paragraph-line",
    });

    gsap.from(headingSplit.words, {
      yPercent: 100,
      opacity: 0,
      stagger: 0.04,
      duration: 0.9,
      ease: "power2.out",
      scrollTrigger: { trigger, start: "top 75%" },
    });

    gsap.from(paraSplit.lines, {
      yPercent: 100,
      opacity: 0,
      stagger: 0.07,
      duration: 0.8,
      ease: "power1.out",
      scrollTrigger: { trigger, start: "top 70%" },
    });

    // Image reveal: wipe in + gentle zoom-out as it enters view
    gsap.from(".vision-image-wrap", {
      clipPath: "inset(0 0 100% 0)",
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: { trigger: ".vision-image-wrap", start: "top 80%" },
    });

    gsap.from(".vision-image", {
      scale: 1.25,
      duration: 1.4,
      ease: "power3.out",
      scrollTrigger: { trigger: ".vision-image-wrap", start: "top 80%" },
    });

    gsap.from(".vision-township-item", {
      y: 24,
      opacity: 0,
      stagger: 0.08,
      duration: 0.7,
      ease: "power1.out",
      scrollTrigger: { trigger: ".vision-township", start: "top 80%" },
    });
  }, []);

  return (
    <section className="aarunya-vision-section relative w-full overflow-hidden bg-[radial-gradient(circle_at_top,_#eef6e4,_#dfe9c8)] py-16 sm:py-20 md:py-28 lg:py-32 px-5 sm:px-8 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 lg:gap-16">
          <div className="lg:col-span-6">
            {/* <span className="inline-block text-[10px] sm:text-xs uppercase tracking-[0.35em] text-[#5a8f3a] font-paragraph mb-4 sm:mb-5">
              Our Vision
            </span> */}
            <div className="overflow-hidden">
              <h2 className="vision-heading text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold leading-[1.1] tracking-tight text-[#2d5016]">
                LIfe Rises at Energy Centric Villa
              </h2>
            </div>

            <div className="vision-body mt-6 sm:mt-8 md:mt-10 max-w-xl">
              <p className="font-paragraph text-sm sm:text-base md:text-[1.05rem] leading-[1.75] text-[#3a4a25]">
                Aarunya Villas is a private world of refined living, where
                space, light, and nature come together in perfect balance.
                Designed as a biophilic community, every home opens into
                greenery with a seamless connection to the outdoors. 
                The community offers three distinct villa typologies Aira,
                Arna, and Aura each with its own character yet sharing a
                philosophy of openness and contemporary elegance. Set within
                Greenrich Highlands, a 500-acre integrated township in
                Tukkuguda, Aarunya enjoys expansive landscapes, strong
                connectivity, and a larger ecosystem built for growth all
                while retaining the feeling of a world of its own.
              </p>
            </div>
          </div>

          <div className="vision-image-wrap hidden lg:flex lg:col-span-6 items-stretch justify-end overflow-hidden">
            <img
              src="/images/renders/double-height.webp"
              alt="5BHK Triplex Premium Villas In Tukkuguda – AarunyaVillas, Greenrich Highlands"
              className="vision-image w-full h-full object-cover will-change-transform"
            />
          </div>

          {/* <div className="vision-township lg:col-span-5 lg:pl-6 lg:border-l lg:border-[#2d5016]/15">
            <span className="inline-block text-[10px] sm:text-xs uppercase tracking-[0.35em] text-[#5a8f3a] font-paragraph mb-4 sm:mb-5">
              Within the Township
            </span>
            <h3 className="text-xl sm:text-2xl md:text-[1.75rem] font-bold text-[#2d5016] leading-snug mb-6 sm:mb-8">
              Spaces that support, without overwhelming.
            </h3>

            <ul className="space-y-3 sm:space-y-4">
              {townshipItems.map((item) => (
                <li
                  key={item.title}
                  className="vision-township-item flex items-start gap-3 sm:gap-4 font-paragraph text-sm sm:text-base text-[#3a4a25]"
                >
                  <span aria-hidden className="text-[#8fbc5f] mt-0.5 flex-none">
                    {item.icon}
                  </span>
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>

            <p className="mt-8 sm:mt-10 font-paragraph italic text-sm sm:text-base text-[#5a8f3a] border-t border-[#2d5016]/15 pt-5 sm:pt-6">
              Everything essential, thoughtfully placed, never imposed.
            </p>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default AarunyaVisionSection;
