import { useGSAP } from "@gsap/react";
import ClipPathTitle from "../components/ClipPathTitle";
import gsap from "gsap";
import PinnedVideoReveal from "../components/PinnedVideoReveal";
import theme from "../constants/theme";

const LifestyleBenefitsSection = () => {
  useGSAP(() => {
    const revealTl = gsap.timeline({
      delay: 1,
      scrollTrigger: {
        trigger: ".lifestyle-benefits-section",
        start: "top 60%",
        end: "top top",
        scrub: 1.5,
      },
    });

    revealTl
      .to(".lifestyle-benefits-section .sunlit-living-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".lifestyle-benefits-section .vastu-aligned-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".lifestyle-benefits-section .villa-community-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
        ease: "circ.out",
      })
      .to(".lifestyle-benefits-section .prime-address-title", {
        duration: 1,
        opacity: 1,
        clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
        ease: "circ.out",
      });
  });

  return (
    <section id="benefits" className="lifestyle-benefits-section">
      <div className="w-full mx-auto pt-12 sm:pt-16 md:pt-20 px-4 sm:px-6 md:px-8">
        <div className="col-center">
          <p>
            Discover the Lifestyle: <br className="hidden sm:block" />
            Explore the Key Benefits of Living at Aarunya Villas
          </p>

          <div className="mt-12 sm:mt-16 md:mt-20 col-center w-full gap-2 sm:gap-3 md:gap-4">
            <ClipPathTitle
              title={"Sunlit Living"}
              color={theme.presets.lifestyleBenefits.sunlitLiving.color}
              bg={theme.presets.lifestyleBenefits.sunlitLiving.bg}
              className={"sunlit-living-title"}
              borderColor={
                theme.presets.lifestyleBenefits.sunlitLiving.borderColor
              }
            />
            <ClipPathTitle
              title={"Vastu Aligned"}
              color={theme.presets.lifestyleBenefits.vastuAligned.color}
              bg={theme.presets.lifestyleBenefits.vastuAligned.bg}
              className={"vastu-aligned-title"}
              borderColor={
                theme.presets.lifestyleBenefits.vastuAligned.borderColor
              }
            />
            <ClipPathTitle
              title={"Villa Community"}
              color={theme.presets.lifestyleBenefits.villaCommunity.color}
              bg={theme.presets.lifestyleBenefits.villaCommunity.bg}
              className={"villa-community-title"}
              borderColor={
                theme.presets.lifestyleBenefits.villaCommunity.borderColor
              }
            />
            {/* <ClipPathTitle
              title={"Prime Address"}
              color={theme.presets.lifestyleBenefits.primeAddress.color}
              bg={theme.presets.lifestyleBenefits.primeAddress.bg}
              className={"prime-address-title"}
              borderColor={
                theme.presets.lifestyleBenefits.primeAddress.borderColor
              }
            /> */}
          </div>

          <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-0">
            <p>And many more premium features ...</p>
          </div>
        </div>
      </div>

      <div className="relative overlay-box w-full">
        <PinnedVideoReveal />
      </div>
    </section>
  );
};

export default LifestyleBenefitsSection;
