import { useState } from "react";
import { Link } from "react-router-dom";
import { submitSellDoLead } from "../services/sellDoService";
import { useEnquiry } from "../context/EnquiryContext";
import {
  validateName,
  validatePhone,
  validateEmail,
  validateConsent,
  normalizePhone,
} from "../utils/validation";

/**
 * Shared lead-capture modal used by the Onload popup, the
 * Enquire Now modal and the Project Access gate.
 *
 * Handles field state, validation, consent (unticked by default), Sell.do
 * submission and marking the visitor as verified. Callers only supply copy,
 * the CRM note and what happens after a successful submission.
 */

const THEMES = {
  dark: {
    backdrop: "bg-black/75 backdrop-blur-md",
    dialog:
      "max-w-lg bg-gradient-to-b from-[#1b2e1b] via-[#162716] to-[#0e1a0e] text-white rounded-3xl p-6 sm:p-8 md:p-9 border border-[#8fbc5f]/40 shadow-[0_25px_60px_rgba(0,0,0,0.65)] overflow-hidden",
    close:
      "top-5 right-5 w-10 h-10 bg-white/10 hover:bg-white/20 text-white/80 hover:text-white",
    badge:
      "inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#8fbc5f]/15 border border-[#8fbc5f]/30 text-[#d4ebc4] text-xs uppercase tracking-widest font-semibold mb-2.5",
    title: "text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white",
    subtitle: "text-white/70 text-xs sm:text-sm mt-1.5 max-w-sm mx-auto leading-relaxed",
    header: "text-center mb-5 sm:mb-6",
    form: "space-y-3.5",
    label: "block text-xs uppercase tracking-wider text-white/75 font-semibold mb-1 pl-1",
    required: "text-[#8fbc5f]",
    input:
      "w-full px-4 py-2.5 sm:py-3 bg-white/5 border text-white placeholder-white/40 focus:outline-none focus:ring-2 transition-all text-sm sm:text-base",
    inputOk: "border-white/20 focus:border-[#8fbc5f] focus:ring-[#8fbc5f]/30",
    inputErr: "border-red-400 focus:ring-red-400/30",
    radius: "rounded-xl",
    radiusR: "rounded-r-xl",
    prefix:
      "inline-flex items-center px-3.5 rounded-l-xl bg-white/10 border border-r-0 border-white/20 text-white/80 text-sm font-medium",
    error: "text-red-400",
    checkbox:
      "mt-1 w-4 h-4 rounded border-white/30 text-[#8fbc5f] focus:ring-[#8fbc5f] accent-[#8fbc5f] cursor-pointer",
    consentText:
      "text-[11px] sm:text-xs text-white/75 leading-snug select-none group-hover:text-white/90 transition-colors",
    link: "text-[#d4ebc4] underline hover:text-white",
    submit:
      "w-full py-3 sm:py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#8fbc5f] to-[#5a8f3a] hover:from-[#9dcc6d] hover:to-[#68a044] text-[#1b2e1b] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-300 transform active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 mt-1.5",
    spinner: "text-[#1b2e1b]",
    glows: true,
  },
  light: {
    backdrop: "bg-black/75 backdrop-blur-sm",
    dialog: "max-w-md bg-white rounded-2xl p-6 sm:p-7 shadow-2xl text-dark-brown",
    close: "top-4 right-4 w-8 h-8 text-gray-400 hover:text-gray-600 hover:bg-gray-100",
    badge:
      "inline-block px-3 py-0.5 bg-mid-brown/15 text-mid-brown rounded-full text-xs font-bold uppercase tracking-wider mb-2",
    title: "text-xl sm:text-2xl font-bold text-dark-brown",
    subtitle: "text-gray-600 text-xs sm:text-sm mt-1 leading-relaxed",
    header: "text-center mb-5",
    form: "space-y-3",
    label: "block text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-1",
    required: "text-red-500",
    input:
      "w-full px-3.5 py-2.5 border text-dark-brown focus:ring-2 outline-none transition-all text-sm sm:text-base",
    inputOk: "border-gray-300 focus:border-dark-brown focus:ring-dark-brown/20",
    inputErr: "border-red-400 focus:ring-red-200",
    radius: "rounded-lg",
    radiusR: "rounded-r-lg",
    prefix:
      "inline-flex items-center px-3 rounded-l-lg bg-gray-100 border border-r-0 border-gray-300 text-gray-600 text-sm font-semibold",
    error: "text-red-500",
    checkbox:
      "mt-0.5 w-4 h-4 rounded border-gray-300 text-dark-brown focus:ring-dark-brown accent-dark-brown cursor-pointer",
    consentText:
      "text-[11px] text-gray-600 leading-snug select-none group-hover:text-gray-800 transition-colors",
    link: "text-mid-brown underline hover:text-dark-brown font-medium",
    submit:
      "w-full bg-dark-brown hover:bg-mid-brown text-white font-bold py-3 rounded-lg transition-colors shadow-lg mt-1.5 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 text-sm uppercase tracking-wide",
    spinner: "text-white",
    glows: false,
  },
};

const VALIDATORS = {
  name: validateName,
  phone: validatePhone,
  email: validateEmail,
  consent: validateConsent,
};

const EMPTY_FORM = { name: "", phone: "", email: "", consent: false };

const FieldError = ({ message, className }) =>
  message ? (
    <p className={`${className} text-xs mt-1 pl-1 flex items-center gap-1`}>
      <span>⚠</span> {message}
    </p>
  ) : null;

const LeadModal = ({
  isOpen,
  onClose,
  onSubmitted,
  note,
  theme = "dark",
  badge,
  title,
  subtitle,
  nameLabel = "Full Name",
  phoneLabel = "Mobile Number",
  submitLabel,
  submittingLabel = "Submitting...",
  showArrow = true,
}) => {
  const t = THEMES[theme];
  const { markVerified } = useEnquiry();
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  if (!isOpen) return null;

  const setField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: VALIDATORS[field](value) }));
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: VALIDATORS[field](formData[field]) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const newErrors = {};
    for (const [field, validate] of Object.entries(VALIDATORS)) {
      const message = validate(formData[field]);
      if (message) newErrors[field] = message;
    }
    setTouched({ name: true, phone: true, email: true, consent: true });
    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    setIsSubmitting(true);
    setSubmitError("");
    const result = await submitSellDoLead({ ...formData, note });
    setIsSubmitting(false);

    if (!result.success) {
      setSubmitError(
        "We couldn't submit your details right now. Please try again in a moment."
      );
      return;
    }

    markVerified();
    setFormData(EMPTY_FORM);
    setErrors({});
    setTouched({});
    onSubmitted?.();
  };

  const inputClass = (field, radius = t.radius) =>
    `${t.input} ${radius} ${touched[field] && errors[field] ? t.inputErr : t.inputOk}`;

  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
      <div className={`absolute inset-0 ${t.backdrop}`} onClick={onClose} />

      <div
        className={`relative w-full z-10 lead-modal-in ${t.dialog}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        {t.glows && (
          <>
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#8fbc5f]/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-[#d4ebc4]/15 rounded-full blur-3xl pointer-events-none" />
          </>
        )}

        <button
          type="button"
          onClick={onClose}
          className={`absolute flex items-center justify-center rounded-full transition-colors duration-200 cursor-pointer ${t.close}`}
          aria-label="Close dialog"
        >
          ✕
        </button>

        <div className={t.header}>
          {badge && (
            <div className={t.badge}>
              <span>{badge}</span>
            </div>
          )}
          <h3 className={t.title}>{title}</h3>
          {subtitle && <p className={t.subtitle}>{subtitle}</p>}
        </div>

        <form onSubmit={handleSubmit} className={t.form} noValidate>
          <div>
            <label className={t.label}>
              {nameLabel} <span className={t.required}>*</span>
            </label>
            <input
              type="text"
              autoComplete="name"
              value={formData.name}
              onBlur={() => handleBlur("name")}
              onChange={(e) => setField("name", e.target.value)}
              placeholder="e.g. Rajesh Kumar"
              className={inputClass("name")}
            />
            <FieldError className={t.error} message={touched.name && errors.name} />
          </div>

          <div>
            <label className={t.label}>
              {phoneLabel} <span className={t.required}>*</span>
            </label>
            <div className="relative flex">
              <span className={t.prefix}>+91</span>
              {/* No maxLength: it would truncate pasted "+91 98765 43210" before normalising. */}
              <input
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                value={formData.phone}
                onBlur={() => handleBlur("phone")}
                onChange={(e) => setField("phone", normalizePhone(e.target.value))}
                placeholder="10-digit mobile number"
                className={inputClass("phone", t.radiusR)}
              />
            </div>
            <FieldError className={t.error} message={touched.phone && errors.phone} />
          </div>

          <div>
            <label className={t.label}>
              Email Address <span className={t.required}>*</span>
            </label>
            <input
              type="email"
              autoComplete="email"
              value={formData.email}
              onBlur={() => handleBlur("email")}
              onChange={(e) => setField("email", e.target.value)}
              placeholder="e.g. rajesh@example.com"
              className={inputClass("email")}
            />
            <FieldError className={t.error} message={touched.email && errors.email} />
          </div>

          <div className="pt-1">
            <label className="flex items-start gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={formData.consent}
                onBlur={() => handleBlur("consent")}
                onChange={(e) => setField("consent", e.target.checked)}
                className={t.checkbox}
              />
              <span className={t.consentText}>
                I authorise Aarunya Villas & its representatives to contact me with updates and
                notifications via Email/SMS/WhatsApp/Call. This will override DND/NDNC. Read our{" "}
                <Link
                  to="/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={t.link}
                  onClick={(e) => e.stopPropagation()}
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            <FieldError className={t.error} message={touched.consent && errors.consent} />
          </div>

          {submitError && (
            <p className={`${t.error} text-xs sm:text-sm text-center`} role="alert">
              {submitError}
            </p>
          )}

          <button type="submit" disabled={isSubmitting} className={t.submit}>
            {isSubmitting ? (
              <>
                <svg className={`animate-spin h-5 w-5 ${t.spinner}`} viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                <span>{submittingLabel}</span>
              </>
            ) : (
              <>
                <span>{submitLabel}</span>
                {showArrow && <span className="text-base sm:text-lg">→</span>}
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeadModal;
