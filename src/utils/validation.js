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
  // Allow letters in any script (incl. combining marks for Indic scripts),
  // spaces, dots, hyphens, and apostrophes
  const nameRegex = /^[\p{L}\p{M}\s.'-]+$/u;
  if (!nameRegex.test(trimmed)) {
    return "Please enter a valid name (letters only)";
  }
  return "";
};

/**
 * Normalises phone input to at most 10 digits. Strips spaces, dashes and
 * other formatting, and drops a leading +91 / 91 / 0 prefix so pasted
 * numbers like "+91 98765 43210" or "098765 43210" become "9876543210".
 * @param {string} raw
 * @returns {string}
 */
export const normalizePhone = (raw) => {
  let digits = (raw || "").replace(/\D/g, "");
  if (digits.length > 10 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length > 10 && digits.startsWith("0")) digits = digits.replace(/^0+/, "");
  return digits.slice(0, 10);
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

