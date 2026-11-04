import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import LocationFooterSection from "../sections/LocationFooterSection";
import useSeo from "../hooks/useSeo";

const ThankYouPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useSeo({
    title: "Thank You | Aarunya Villas",
    description: "Thank you for registering your interest in Aarunya Villas, Tukkuguda. Our representative will contact you shortly.",
  });

  return (
    <div className="min-h-screen w-full bg-main-bg text-milk flex flex-col justify-between overflow-x-hidden selection:bg-light-brown selection:text-dark-brown">
      {/* Top Navigation Bar */}
      <header className="fixed top-0 left-0 w-full z-50 p-4 sm:p-6 flex justify-between items-center pointer-events-none">
        <Link
          to="/"
          className="pointer-events-auto bg-milk/80 backdrop-blur-md shadow-sm rounded-md p-2 sm:p-2.5 transition-transform hover:scale-105"
        >
          <img
            src="/aarunya.svg"
            alt="Aarunya Villas"
            className="w-16 sm:w-20 md:w-24 h-auto cursor-pointer"
          />
        </Link>

        <button
          onClick={() => navigate("/")}
          className="pointer-events-auto flex items-center gap-2 font-bold text-xs sm:text-sm uppercase tracking-wider bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white px-4 sm:px-6 py-2.5 rounded-full transition-all duration-300"
        >
          ← Return to Home
        </button>
      </header>

      {/* Main Content Area */}
      <main className="relative pt-32 sm:pt-40 md:pt-48 pb-16 sm:pb-24 px-4 sm:px-6 md:px-12 flex-1 flex flex-col items-center justify-center">
        {/* Decorative background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-light-brown/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl w-full mx-auto text-center">
          {/* Animated checkmark circle */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 sm:mb-8 rounded-full bg-gradient-to-tr from-light-brown to-mid-brown flex items-center justify-center text-dark-brown shadow-[0_0_50px_rgba(143,188,95,0.4)] animate-bounce-subtle">
            <svg
              className="w-10 h-10 sm:w-12 sm:h-12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <span className="inline-block text-light-brown text-xs sm:text-sm uppercase tracking-[0.4em] font-semibold mb-3">
            Enquiry Received
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-white leading-tight">
            Thank You for Your Interest
          </h1>

          <p className="mt-4 sm:mt-6 text-white/85 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
            Your inquiry has been successfully received by the Aarunya Villas sales concierge team. Our senior villa specialist will connect with you within 24 hours.
          </p>

          {/* Quick Action Navigation */}
          <div className="mt-10 sm:mt-14 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={() => navigate("/")}
              className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-light-brown hover:bg-milk text-dark-brown font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-lg hover:scale-105 cursor-pointer"
            >
              Return to Home
            </button>
            <Link
              to="/clubhouse"
              className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 border border-white/15 hover:scale-105"
            >
              Explore Club Aarunya
            </Link>
            <Link
              to="/specifications"
              className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 border border-white/15 hover:scale-105"
            >
              Villa Specifications
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <LocationFooterSection />

      <style>{`
        @keyframes bounceSubtle {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        .animate-bounce-subtle {
          animation: bounceSubtle 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default ThankYouPage;

