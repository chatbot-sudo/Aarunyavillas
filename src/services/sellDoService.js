/**
 * Lead submission client.
 *
 * Posts lead details to our own server endpoint (/api/lead), which holds the
 * Sell.do API key server-side and performs a single request to the CRM. This
 * replaces the previous browser-side integration that (a) exposed the API key
 * in client code, (b) created every lead twice (image beacon + fetch), and
 * (c) always reported success because `no-cors` responses are opaque.
 */

import { markLeadCaptured } from "../utils/leadCapture";

const LEAD_ENDPOINT = "/api/lead";

/**
 * Submit a lead.
 *
 * @param {Object} leadData
 * @param {string} leadData.name  - Lead full name
 * @param {string} leadData.phone - Lead 10-digit phone number
 * @param {string} leadData.email - Lead email address
 * @param {string} [leadData.note] - Note identifying the form source
 * @param {string} [leadData.srd]  - Campaign SRD (falls back to URL query param)
 * @returns {Promise<{success: boolean, error?: any}>} real result from the CRM
 */
export const submitSellDoLead = async ({
  name,
  phone,
  email,
  note = "Website Inquiry",
  srd = "",
}) => {
  try {
    // Resolve campaign SRD from the URL if not supplied.
    let campaignSrd = srd;
    if (!campaignSrd && typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      campaignSrd = urlParams.get("srd") || urlParams.get("utm_campaign") || "";
    }

    const response = await fetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: (name || "").trim(),
        phone: (phone || "").trim(),
        email: (email || "").trim(),
        note: (note || "Website Lead").trim(),
        srd: campaignSrd,
      }),
    });

    let data = {};
    try {
      data = await response.json();
    } catch {
      /* non-JSON response — treat as failure below */
    }

    if (!response.ok || !data.success) {
      return {
        success: false,
        error: (data && data.error) || `Request failed (${response.status})`,
      };
    }

    // Only on a confirmed success do we remember the visitor + broadcast it.
    markLeadCaptured({ phone, name, email });

    return { success: true };
  } catch (error) {
    console.error("Lead submission failed:", error);
    return { success: false, error };
  }
};
