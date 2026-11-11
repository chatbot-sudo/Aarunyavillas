/**
 * Sell.do CRM lead submission (client side).
 *
 * Leads are posted to our own /api/lead serverless function, which holds the
 * Sell.do API key and forwards a single create request to Sell.do.
 */

/**
 * Submit a lead to Sell.do via /api/lead.
 *
 * @param {Object} leadData
 * @param {string} leadData.name
 * @param {string} leadData.phone - 10-digit mobile number
 * @param {string} leadData.email
 * @param {boolean} leadData.consent - explicit communication consent
 * @param {string} [leadData.note] - which form / villa the lead came from
 * @param {string} [leadData.srd] - campaign SRD (defaults to ?srd= / ?utm_campaign=)
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export const submitSellDoLead = async ({
  name,
  phone,
  email,
  consent,
  note = "Website Inquiry",
  srd = "",
}) => {
  let campaignSrd = srd;
  if (!campaignSrd && typeof window !== "undefined") {
    const urlParams = new URLSearchParams(window.location.search);
    campaignSrd = urlParams.get("srd") || urlParams.get("utm_campaign") || "";
  }

  try {
    const response = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: (name || "").trim(),
        phone: (phone || "").trim(),
        email: (email || "").trim(),
        consent: consent === true,
        note,
        srd: campaignSrd,
      }),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      return { success: false, error: data.error || `HTTP ${response.status}` };
    }
    return { success: true };
  } catch (error) {
    console.error("Lead submission failed:", error);
    return { success: false, error: error?.message || "Network error" };
  }
};
