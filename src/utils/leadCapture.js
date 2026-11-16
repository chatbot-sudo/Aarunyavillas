/**
 * Shared "has this visitor already given us their details?" state.
 *
 * Previously every gating component (NavBar, villa cards, site scan) read
 * localStorage into its own `useState` at mount and never re-synced. After a
 * visitor submitted one form, the other components still held a stale `false`
 * and kept re-prompting — each prompt creating another duplicate lead.
 *
 * These helpers read the flag fresh at the moment it is needed and broadcast a
 * window event when a lead is captured, so every mounted component can update.
 */

export const LEAD_VERIFIED_KEY = "phoneVerified";
export const LEAD_CAPTURED_EVENT = "aarunya:lead-captured";

/** Reads the flag fresh from localStorage (safe in private mode / SSR). */
export const isLeadCaptured = () => {
  try {
    return localStorage.getItem(LEAD_VERIFIED_KEY) === "true";
  } catch {
    return false;
  }
};

/** Marks the visitor as captured, stores their details, and notifies listeners. */
export const markLeadCaptured = ({ phone, name, email } = {}) => {
  try {
    localStorage.setItem(LEAD_VERIFIED_KEY, "true");
    if (phone) localStorage.setItem("userPhone", phone);
    if (name) localStorage.setItem("userName", name);
    if (email) localStorage.setItem("userEmail", email);
  } catch {
    /* localStorage unavailable (private mode) — ignore */
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(LEAD_CAPTURED_EVENT));
  }
};

/**
 * Subscribes to lead-captured changes (same tab via custom event, other tabs
 * via the native storage event). Returns an unsubscribe function.
 */
export const onLeadCaptured = (handler) => {
  if (typeof window === "undefined") return () => {};
  const sameTab = () => handler();
  const otherTab = (e) => {
    if (e.key === LEAD_VERIFIED_KEY) handler();
  };
  window.addEventListener(LEAD_CAPTURED_EVENT, sameTab);
  window.addEventListener("storage", otherTab);
  return () => {
    window.removeEventListener(LEAD_CAPTURED_EVENT, sameTab);
    window.removeEventListener("storage", otherTab);
  };
};
