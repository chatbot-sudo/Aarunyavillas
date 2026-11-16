import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { submitSellDoLead } from "../services/sellDoService";
import { isLeadCaptured, onLeadCaptured } from "../utils/leadCapture";
import {
  validateName,
  validatePhone,
  validateEmail,
  validateConsent,
  normalizePhoneInput,
} from "../utils/validation";

// Routes where the onload popup must never appear.
const SUPPRESSED_ROUTES = ["/thank-you", "/privacy-policy"];

/**
 * Onload Popup Form Component
 * Displays automatically on website load.
 * Captures Name, Phone Number, Email, and DND/NDNC Communication Authorization.
 * Includes complete input validation.
 * Pushes lead to Sell.do CRM API.
 * Redirects user to Thank You page upon submission.
 */
const OnloadPopupForm = ({ splashDone = true }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    // Trigger the popup after an 8s delay, but re-check eligibility when the
    // timer actually fires (not just at mount). This prevents the popup from
    // appearing after the visitor has already submitted a form elsewhere, or
    // on the thank-you / privacy pages.
    const timer = setTimeout(() => {
      const isDismissed =
        sessionStorage.getItem("aarunya_onload_dismissed") === "true";
      if (
        isLeadCaptured() ||
        isDismissed ||
        SUPPRESSED_ROUTES.includes(window.location.pathname)
      ) {
        return;
      }
      setIsOpen(true);
    }, 8000);

    return () => clearTimeout(timer);
  }, [splashDone]);

  // If a lead is captured anywhere else while this popup is pending/open, close it.
  useEffect(() => onLeadCaptured(() => setIsOpen(false)), []);

  const handleClose = () => {
    sessionStorage.setItem("aarunya_onload_dismissed", "true");
    setIsOpen(false);
  };

  const validateAll = () => {
    const newErrors = {
      name: validateName(formData.name),
      phone: validatePhone(formData.phone),
      email: validateEmail(formData.email),
      consent: validateConsent(formData.consent),
    };

    // Remove empty error keys
    Object.keys(newErrors).forEach((key) => {
      if (!newErrors[key]) delete newErrors[key];
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    let error = "";
    if (field === "name") error = validateName(formData.name);
    if (field === "phone") error = validatePhone(formData.phone);
    if (field === "email") error = validateEmail(formData.email);
    if (field === "consent") error = validateConsent(formData.consent);

    setErrors((prev) => ({
      ...prev,
      [field]: error,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, phone: true, email: true, consent: true });

    if (!validateAll() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");

    const result = await submitSellDoLead({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      note: "Onload Popup Form Lead",
    });

    if (!result.success) {
      // Do NOT navigate to the thank-you page on failure — the visitor must
      // know their details were not received.
      setSubmitError(
        "Sorry, we couldn't submit your details. Please try again or call us directly."
      );
      setIsSubmitting(false);
      return;
    }

    // Success: mark session, close modal, go to Thank You page.
    sessionStorage.setItem("aarunya_onload_dismissed", "true");
    setIsOpen(false);
    setIsSubmitting(false);
    navigate("/thank-you");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-md transition-opacity duration-300"
        onClick={handleClose}
      />

      {/* Modal Dialog */}
      <div
        className="relative w-full max-w-lg bg-gradient-to-b from-[#1b2e1b] via-[#152515] to-[#0f1b0f] text-white rounded-3xl p-6 sm:p-8 md:p-9 border border-[#8fbc5f]/30 shadow-[0_25px_60px_rgba(0,0,0,0.6)] animate-fade-in-up z-10 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle decorative gold light corner */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#8fbc5f]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-[#d4ebc4]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors duration-200 cursor-pointer"
          aria-label="Close dialog"
        >
          ✕
        </button>

        {/* Brand Header */}
        <div className="text-center mb-5 sm:mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#8fbc5f]/15 border border-[#8fbc5f]/30 text-[#d4ebc4] text-xs uppercase tracking-widest font-semibold mb-2.5">
            <span>Exclusive Gated Community</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
            Experience Aarunya Villas
          </h3>
          <p className="text-white/70 text-xs sm:text-sm mt-1.5 max-w-sm mx-auto leading-relaxed">
            5BHK Triplex Luxury Villas in Tukkuguda. Register to unlock floor plans, master layout & pricing.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          {/* Name Field */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-white/75 font-semibold mb-1 pl-1">
              Full Name <span className="text-[#8fbc5f]">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onBlur={() => handleBlur("name")}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, name: e.target.value }));
                if (errors.name) {
                  setErrors((prev) => ({ ...prev, name: validateName(e.target.value) }));
                }
              }}
              placeholder="e.g. Rajesh Kumar"
              className={`w-full px-4 py-2.5 sm:py-3 rounded-xl bg-white/5 border text-white placeholder-white/40 focus:outline-none focus:ring-2 transition-all text-sm sm:text-base ${
                touched.name && errors.name
                  ? "border-red-400 focus:ring-red-400/30"
                  : "border-white/20 focus:border-[#8fbc5f] focus:ring-[#8fbc5f]/30"
              }`}
            />
            {touched.name && errors.name && (
              <p className="text-red-400 text-xs mt-1 pl-1 flex items-center gap-1">
                <span>⚠</span> {errors.name}
              </p>
            )}
          </div>

          {/* Phone Field */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-white/75 font-semibold mb-1 pl-1">
              Mobile Number <span className="text-[#8fbc5f]">*</span>
            </label>
            <div className="relative flex">
              <span className="inline-flex items-center px-3.5 rounded-l-xl bg-white/10 border border-r-0 border-white/20 text-white/80 text-sm font-medium">
                +91
              </span>
              <input
                type="tel"
                inputMode="numeric"
                value={formData.phone}
                onBlur={() => handleBlur("phone")}
                onChange={(e) => {
                  const cleaned = normalizePhoneInput(e.target.value);
                  setFormData((prev) => ({ ...prev, phone: cleaned }));
                  if (errors.phone) {
                    setErrors((prev) => ({ ...prev, phone: validatePhone(cleaned) }));
                  }
                }}
                placeholder="10-digit mobile number"
                className={`w-full px-4 py-2.5 sm:py-3 rounded-r-xl bg-white/5 border text-white placeholder-white/40 focus:outline-none focus:ring-2 transition-all text-sm sm:text-base ${
                  touched.phone && errors.phone
                    ? "border-red-400 focus:ring-red-400/30"
                    : "border-white/20 focus:border-[#8fbc5f] focus:ring-[#8fbc5f]/30"
                }`}
              />
            </div>
            {touched.phone && errors.phone && (
              <p className="text-red-400 text-xs mt-1 pl-1 flex items-center gap-1">
                <span>⚠</span> {errors.phone}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-white/75 font-semibold mb-1 pl-1">
              Email Address <span className="text-[#8fbc5f]">*</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onBlur={() => handleBlur("email")}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, email: e.target.value }));
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: validateEmail(e.target.value) }));
                }
              }}
              placeholder="e.g. rajesh@example.com"
              className={`w-full px-4 py-2.5 sm:py-3 rounded-xl bg-white/5 border text-white placeholder-white/40 focus:outline-none focus:ring-2 transition-all text-sm sm:text-base ${
                touched.email && errors.email
                  ? "border-red-400 focus:ring-red-400/30"
                  : "border-white/20 focus:border-[#8fbc5f] focus:ring-[#8fbc5f]/30"
              }`}
            />
            {touched.email && errors.email && (
              <p className="text-red-400 text-xs mt-1 pl-1 flex items-center gap-1">
                <span>⚠</span> {errors.email}
              </p>
            )}
          </div>

          {/* DND/NDNC Authorization & Privacy Policy Checkbox */}
          <div className="pt-1">
            <label className="flex items-start gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={formData.consent}
                onBlur={() => handleBlur("consent")}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, consent: e.target.checked }));
                  if (errors.consent) {
                    setErrors((prev) => ({ ...prev, consent: validateConsent(e.target.checked) }));
                  }
                }}
                className="mt-1 w-4 h-4 rounded border-white/30 text-[#8fbc5f] focus:ring-[#8fbc5f] accent-[#8fbc5f] cursor-pointer"
              />
              <span className="text-[11px] sm:text-xs text-white/75 leading-snug select-none group-hover:text-white/90 transition-colors">
                I authorise Aarunya Villas & its representatives to contact me with updates and notifications via Email/SMS/WhatsApp/Call. This will override DND/NDNC. Read our{" "}
                <Link
                  to="/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#d4ebc4] underline hover:text-white"
                  onClick={(e) => e.stopPropagation()}
                >
                  Privacy Policy
                </Link>.
              </span>
            </label>
            {touched.consent && errors.consent && (
              <p className="text-red-400 text-xs mt-1 pl-1 flex items-center gap-1">
                <span>⚠</span> {errors.consent}
              </p>
            )}
          </div>

          {/* Submission error */}
          {submitError && (
            <p className="text-red-400 text-xs pl-1 flex items-center gap-1" role="alert">
              <span>⚠</span> {submitError}
            </p>
          )}

          {/* Submit Button */}
          <div className="pt-1.5">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 sm:py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#8fbc5f] to-[#6b9f4a] hover:from-[#9dcc6d] hover:to-[#78af54] text-[#1b2e1b] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-300 transform active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-[#1b2e1b]" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Download Brochure & Enquire</span>
                  <span className="text-base sm:text-lg">→</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(24px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default OnloadPopupForm;
