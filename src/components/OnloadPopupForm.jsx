import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useEnquiry } from "../context/EnquiryContext";
import LeadModal from "./LeadModal";

const DISMISSED_KEY = "aarunya_onload_dismissed";
const DELAY_MS = 8000;
// Pages where an unsolicited lead popup makes no sense.
const EXCLUDED_PATHS = ["/thank-you", "/privacy-policy"];

const wasDismissed = () => {
  try {
    return sessionStorage.getItem(DISMISSED_KEY) === "true";
  } catch {
    return false;
  }
};

const rememberDismissed = () => {
  try {
    sessionStorage.setItem(DISMISSED_KEY, "true");
  } catch {
    // ignore storage errors
  }
};

/**
 * Onload Popup Form
 * Shown once per session, DELAY_MS after the splash screen finishes, unless the
 * visitor has already submitted any lead form or is on an excluded page.
 */
const OnloadPopupForm = ({ splashDone = true }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { isVerified, isEnquireModalOpen } = useEnquiry();
  const [timerFired, setTimerFired] = useState(false);
  const [dismissed, setDismissed] = useState(wasDismissed);

  useEffect(() => {
    if (!splashDone || dismissed || isVerified) return;
    const timer = setTimeout(() => setTimerFired(true), DELAY_MS);
    return () => clearTimeout(timer);
  }, [splashDone, dismissed, isVerified]);

  // Evaluated on every render, so a submission made elsewhere (or navigating to
  // an excluded page) suppresses the popup even after the timer has fired.
  const isOpen =
    timerFired &&
    !dismissed &&
    !isVerified &&
    !isEnquireModalOpen &&
    !EXCLUDED_PATHS.includes(pathname);

  const handleClose = () => {
    rememberDismissed();
    setDismissed(true);
  };

  return (
    <LeadModal
      isOpen={isOpen}
      onClose={handleClose}
      onSubmitted={() => {
        handleClose();
        navigate("/thank-you");
      }}
      note="Onload Popup Form Lead"
      badge="Exclusive Gated Community"
      title="Experience Aarunya Villas"
      subtitle="5BHK Triplex Luxury Villas in Tukkuguda. Register to unlock floor plans, master layout & pricing."
      submitLabel="Download Brochure & Enquire"
    />
  );
};

export default OnloadPopupForm;
