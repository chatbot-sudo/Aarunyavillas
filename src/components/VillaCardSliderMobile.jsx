import { villaProfiles } from "../constants";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import PhoneVerificationPopup from "./PhoneVerificationPopup";

const VillaCardSliderMobile = () => {
  const navigate = useNavigate();
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);
  const [showPhonePopup, setShowPhonePopup] = useState(false);
  const [pendingVilla, setPendingVilla] = useState(null);

  // Check localStorage on mount
  useEffect(() => {
    const verified = localStorage.getItem("phoneVerified");
    if (verified === "true") {
      setIsPhoneVerified(true);
    }
  }, []);

  const handleVillaClick = (villa) => {
    const villaId = villa.id;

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

  const handlePhoneSuccess = () => {
    setIsPhoneVerified(true);
    setPendingVilla(null);
  };

  return (
    <>
      <div className="flex flex-col gap-6 mt-8">
        {villaProfiles.map((villa) => (
          <div
            key={villa.name}
            onClick={() => handleVillaClick(villa)}
            className="relative w-full h-80 overflow-hidden rounded-2xl shadow-lg cursor-pointer group active:scale-95 transition-transform duration-200"
          >
            <img
              src={`/images/${villa.color}.jpg`}
              alt={`Villa ${villa.name} – 5BHK Triplex Villas For Sale In Tukkuguda – AarunyaVillas`}
              className="w-full h-full object-cover transition-transform duration-300 group-active:scale-110"
            />

            {/* Tap indicator */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-900">
              Tap to View
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <h3 className="text-white text-3xl font-bold mb-2">
                {villa.name}
              </h3>
              <p className="text-white text-lg opacity-90">
                {villa.sqft}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Project Access Popup with Name, Phone, and Email */}
      <PhoneVerificationPopup
        isOpen={showPhonePopup}
        onClose={() => {
          setShowPhonePopup(false);
          setPendingVilla(null);
        }}
        onSuccess={handlePhoneSuccess}
        pendingVillaId={pendingVilla?.id}
        villaName={pendingVilla?.name}
      />
    </>
  );
};

export default VillaCardSliderMobile;
