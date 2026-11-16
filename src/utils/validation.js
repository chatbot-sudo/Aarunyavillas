/**
 * Form Validation Utilities for Aarunya Villas
 */

/**
 * Validates full name
 * @param {string} name
 * @returns {string} Error message or empty string if valid
 */
export const validateName = (name) => {
  if (!name || !name.trim()) {
    return "Please enter your full name";
  }
  const trimmed = name.trim();
  if (trimmed.length < 2) {
    return "Name must be at least 2 characters";
  }
  if (trimmed.length > 60) {
    return "Name cannot exceed 60 characters";
  }
  // Allow letters from any script (Latin, Telugu, Hindi/Devanagari, etc.),
  // combining marks (accents like "José"), spaces, dots, hyphens, apostrophes.
  const nameRegex = /^[\p{L}\p{M}\s.'-]+$/u;
  if (!nameRegex.test(trimmed)) {
    return "Please enter a valid name";
  }
  return "";
};

/**
 * Normalises raw phone input into at most 10 local digits.
 * Strips non-digits, drops a pasted +91 country code or a leading 0,
 * then caps at 10 digits. Used by the form inputs so pasting a value
 * like "+91 98765 43210" keeps all 10 digits instead of truncating.
 * @param {string} raw
 * @returns {string}
 */
export const normalizePhoneInput = (raw) => {
  let cleaned = String(raw || "").replace(/\D/g, "");
  if (cleaned.length > 10 && cleaned.startsWith("91")) {
    cleaned = cleaned.slice(2);
  }
  if (cleaned.length > 10 && cleaned.startsWith("0")) {
    cleaned = cleaned.slice(1);
  }
  return cleaned.slice(0, 10);
};

/**
 * Validates 10-digit Indian mobile number
 * @param {string} phone
 * @returns {string} Error message or empty string if valid
 */
export const validatePhone = (phone) => {
  if (!phone) {
    return "Please enter your mobile number";
  }
  const cleanPhone = phone.replace(/\D/g, "");
  if (!cleanPhone) {
    return "Please enter your mobile number";
  }
  if (cleanPhone.length !== 10) {
    return "Mobile number must be exactly 10 digits";
  }
  // Indian mobile numbers must start with 6, 7, 8, or 9
  if (!/^[6-9]/.test(cleanPhone)) {
    return "Please enter a valid mobile number starting with 6, 7, 8, or 9";
  }
  // Check for repeated single digit (e.g. 0000000000, 9999999999, 1111111111)
  if (/^(\d)\1{9}$/.test(cleanPhone)) {
    return "Please enter a valid mobile number";
  }
  return "";
};

/**
 * Validates email address
 * @param {string} email
 * @returns {string} Error message or empty string if valid
 */
export const validateEmail = (email) => {
  if (!email || !email.trim()) {
    return "Please enter your email address";
  }
  const trimmed = email.trim();
  // Comprehensive email format validation
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  if (!emailRegex.test(trimmed)) {
    return "Please enter a valid email address";
  }
  return "";
};

/**
 * Validates consent checkbox
 * @param {boolean} consent
 * @returns {string} Error message or empty string if valid
 */
export const validateConsent = (consent) => {
  if (!consent) {
    return "Please authorize communication to continue";
  }
  return "";
};

