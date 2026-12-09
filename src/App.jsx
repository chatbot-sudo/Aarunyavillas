import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import HeroSection from "./sections/HeroSection";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import VillaShowcaseSection from "./sections/VillaShowcaseSection";
import VillaShowcaseMobileSection from "./sections/VillaShowcaseMobileSection";
import { useGSAP } from "@gsap/react";
import ProjectHighlightsSection from "./sections/ProjectHighlightsSection";
import GrandEntrySection from "./sections/GrandEntrySection";
import AarunyaVisionSection from "./sections/AarunyaVisionSection";
import LifestyleBenefitsSection from "./sections/LifestyleBenefitsSection";
import ResidentTestimonialsSection from "./sections/ResidentTestimonialsSection";
import LocationFooterSection from "./sections/LocationFooterSection";
import { useMediaQuery } from "react-responsive";
import VillaDetail from "./pages/VillaDetail";
import ClubhousePage from "./pages/ClubhousePage";
// import ClubAmenitiesSection from "./sections/ClubAmenitiesSection"; // hidden on home for now
import CentralParkPage from "./pages/CentralParkPage";
// import CentralParkSection from "./sections/CentralParkSection"; // hidden on home for now
import SiteScanPage from "./pages/SiteScanPage";
import SpecificationsPage from "./pages/SpecificationsPage";
import SpecificationsTeaserSection from "./sections/SpecificationsTeaserSection";
import ThankYouPage from "./pages/ThankYouPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import BlogPage from "./pages/BlogPage";
import BlogPostPage from "./pages/BlogPostPage";
import InteractiveLightCursor from "./components/InteractiveLightCursor";
import SplashScreen from "./components/SplashScreen";
import OnloadPopupForm from "./components/OnloadPopupForm";
import EnquireNowModal from "./components/EnquireNowModal";
import { EnquiryProvider } from "./context/EnquiryContext";
import { useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import useSeo from "./hooks/useSeo";
import { SEO } from "./constants/seo";


gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

// Home Page Component
const HomePage = () => {
  useSeo(SEO.home);

  const isDesktop = useMediaQuery({
    query: "(min-width: 1025px)",
  });

  useGSAP(() => {
    // Only enable ScrollSmoother on desktop for better performance
    if (isDesktop) {
      ScrollSmoother.create({
        smooth: 3,
        effects: true,
      });
    }
  }, [isDesktop]);

  return (
    <main className="w-full max-w-full overflow-x-hidden">
      <NavBar />
      {isDesktop ? (
        <div id="smooth-wrapper">
          <div id="smooth-content">
            <HeroSection />
            <ProjectHighlightsSection />
            <GrandEntrySection />
            <AarunyaVisionSection />
            <VillaShowcaseSection />

            {/* Hidden for now: <ClubAmenitiesSection /> <CentralParkSection /> */}
            <SpecificationsTeaserSection />

            <div>
              <LifestyleBenefitsSection />
              <ResidentTestimonialsSection />
            </div>

            <LocationFooterSection />
          </div>
        </div>
      ) : (
        <>
          <HeroSection />
          <ProjectHighlightsSection />
          <GrandEntrySection />
          <AarunyaVisionSection />
          <VillaShowcaseMobileSection />
          {/* Hidden for now: <ClubAmenitiesSection /> <CentralParkSection /> */}
          <SpecificationsTeaserSection />
          <div>
            <LifestyleBenefitsSection />
            <ResidentTestimonialsSection />
          </div>

          <LocationFooterSection />
        </>
      )}
    </main>
  );
};

// Main App Component with Routing
const App = () => {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <EnquiryProvider>
      <Router>
        {!splashDone && <SplashScreen onDone={() => setSplashDone(true)} />}
        <InteractiveLightCursor />
        <OnloadPopupForm splashDone={splashDone} />
        <EnquireNowModal />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/villa/:villaId" element={<VillaDetail />} />
          <Route path="/clubhouse" element={<ClubhousePage />} />
          <Route path="/central-park" element={<CentralParkPage />} />
          <Route path="/site-scan" element={<SiteScanPage />} />
          <Route path="/specifications" element={<SpecificationsPage />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
        </Routes>
        <Analytics />
      </Router>
    </EnquiryProvider>
  );
};

export default App;
