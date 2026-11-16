import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { submitSellDoLead } from "../services/sellDoService";
import {
  validateName,
  validatePhone,
  validateEmail,
  validateConsent,
  normalizePhoneInput,
} from "../utils/validation";

/**
 * Project Access Modal Component
 * Replaces the phone-only verification popup.
 * Captures Name, Phone Number, Email fields, and DND/NDNC Authorization.
 * Complete real-time and submit validations.
 * Integrates lead with Sell.do CRM API.
 * Keeps destination project pages intact (does NOT redirect to thank you page, as instructed).
 */
const ProjectAccessModal = ({
  isOpen,
  onClose,
  onSuccess,
  pendingVillaId = null,
  villaName = "",
  title = "Exclusive Project Access",
  subtitle = "Please enter your details to view floor plans and villa architecture.",
}) => {
  const navigate = useNavigate();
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

  if (!isOpen) return null;

  const validateAll = () => {
    const newErrors = {
      name: validateName(formData.name),
      phone: validatePhone(formData.phone),
      email: validateEmail(formData.email),
      consent: validateConsent(formData.consent),
    };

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

    const noteContent = `Project Access Lead - ${villaName || pendingVillaId || "Floor Plans"}`;

    // Submit lead to the CRM. On success the service persists the "verified"
    // flag and broadcasts it (see leadCapture), so other gating components stop
    // re-prompting. We only grant access / navigate when it truly succeeded.
    const result = await submitSellDoLead({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      note: noteContent,
    });

    if (!result.success) {
      setSubmitError(
        "Sorry, we couldn't submit your details. Please try again or call us directly."
      );
      setIsSubmitting(false);
      return;
    }

    // Reset & close
    setFormData({ name: "", phone: "", email: "", consent: false });
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
    onClose?.();

    // Trigger success callback (e.g., expand plans submenu)
    if (onSuccess) {
      onSuccess();
    }

    // If pendingVillaId provided, navigate to that destination project page.
    // Note: for project leads do NOT redirect to thank you page; proceed to project page.
    if (pendingVillaId) {
      navigate(`/villa/${pendingVillaId}`);
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 100);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div
        className="relative bg-white rounded-2xl p-6 sm:p-7 w-full max-w-md shadow-2xl animate-fade-in-up z-10 text-dark-brown"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 cursor-pointer"
          aria-label="Close"
        >
          ✕
        </button>

        {/* Header */}
        <div className="text-center mb-5">
          <span className="inline-block px-3 py-0.5 bg-mid-brown/15 text-mid-brown rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            Aarunya Villas
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-dark-brown">
            {title}
          </h3>
          <p className="text-gray-600 text-xs sm:text-sm mt-1 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          {/* Name Field */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1">
              Full Name <span className="text-red-500">*</span>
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
              className={`w-full px-3.5 py-2.5 rounded-lg border text-dark-brown focus:ring-2 outline-none transition-all text-sm sm:text-base ${
                touched.name && errors.name
                  ? "border-red-400 focus:ring-red-200"
                  : "border-gray-300 focus:border-dark-brown focus:ring-dark-brown/20"
              }`}
            />
            {touched.name && errors.name && (
              <p className="text-red-500 text-xs mt-1 pl-1 flex items-center gap-1">
                <span>⚠</span> {errors.name}
              </p>
            )}
          </div>

          {/* Phone Field */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <div className="relative flex">
              <span className="inline-flex items-center px-3 rounded-l-lg bg-gray-100 border border-r-0 border-gray-300 text-gray-600 text-sm font-semibold">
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
                className={`w-full px-3.5 py-2.5 rounded-r-lg border text-dark-brown focus:ring-2 outline-none transition-all text-sm sm:text-base ${
                  touched.phone && errors.phone
                    ? "border-red-400 focus:ring-red-200"
                    : "border-gray-300 focus:border-dark-brown focus:ring-dark-brown/20"
                }`}
              />
            </div>
            {touched.phone && errors.phone && (
              <p className="text-red-500 text-xs mt-1 pl-1 flex items-center gap-1">
                <span>⚠</span> {errors.phone}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1">
              Email Address <span className="text-red-500">*</span>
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
              className={`w-full px-3.5 py-2.5 rounded-lg border text-dark-brown focus:ring-2 outline-none transition-all text-sm sm:text-base ${
                touched.email && errors.email
                  ? "border-red-400 focus:ring-red-200"
                  : "border-gray-300 focus:border-dark-brown focus:ring-dark-brown/20"
              }`}
            />
            {touched.email && errors.email && (
              <p className="text-red-500 text-xs mt-1 pl-1 flex items-center gap-1">
                <span>⚠</span> {errors.email}
              </p>
            )}
          </div>

          {/* DND/NDNC Authorization & Privacy Policy Checkbox */}
          <div className="pt-1">
            <label className="flex items-start gap-2 cursor-pointer group">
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
                className="mt-0.5 w-4 h-4 rounded border-gray-300 text-dark-brown focus:ring-dark-brown accent-dark-brown cursor-pointer"
              />
              <span className="text-[11px] text-gray-600 leading-snug select-none group-hover:text-gray-800 transition-colors">
                I authorise Aarunya Villas & its representatives to contact me with updates and notifications via Email/SMS/WhatsApp/Call. This will override DND/NDNC. Read our{" "}
                <Link
                  to="/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-mid-brown underline hover:text-dark-brown font-medium"
                  onClick={(e) => e.stopPropagation()}
                >
                  Privacy Policy
                </Link>.
              </span>
            </label>
            {touched.consent && errors.consent && (
              <p className="text-red-500 text-xs mt-1 pl-1 flex items-center gap-1">
                <span>⚠</span> {errors.consent}
              </p>
            )}
          </div>

          {/* Submission error */}
          {submitError && (
            <p className="text-red-500 text-xs pl-1 flex items-center gap-1" role="alert">
              <span>⚠</span> {submitError}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-dark-brown hover:bg-mid-brown text-white font-bold py-3 rounded-lg transition-colors shadow-lg mt-1.5 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 text-sm uppercase tracking-wide"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                <span>Verifying...</span>
              </>
            ) : (
              <span>Proceed to Project Details →</span>
            )}
          </button>
        </form>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ProjectAccessModal;
