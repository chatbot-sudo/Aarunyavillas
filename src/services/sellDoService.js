/**
 * Sell.do CRM Lead Submission Service
 * 
 * End-point URL: https://app.sell.do/api/leads/create
 * API Key: 61823efdad0619cff0675c8340249fa7
 * Sample URL: https://app.sell.do/api/leads/create?sell_do[form][lead][name]=testlead&sell_do[form][lead][email]=avinash.t@amur***ch.com&sell_do[form][lead][phone]=997***9900&api_key=61823efdad0619cff0675c8340249fa7&sell_do[form][note][content]=test&sell_do[campaign][srd]=$Srd
 */

const SELL_DO_ENDPOINT = "https://app.sell.do/api/leads/create";
const SELL_DO_API_KEY = "61823efdad0619cff0675c8340249fa7";

/**
 * Submit lead to Sell.do CRM
 * 
 * @param {Object} leadData
 * @param {string} leadData.name - Lead Full Name
 * @param {string} leadData.phone - Lead 10-digit Phone Number
 * @param {string} leadData.email - Lead Email Address
 * @param {string} [leadData.note] - Note / Content specifying form source or villa interest
 * @param {string} [leadData.srd] - Campaign SRD code (falls back to URL query parameter or empty)
 * @returns {Promise<{success: boolean, error?: any}>}
 */
export const submitSellDoLead = async ({
  name,
  phone,
  email,
  note = "Website Inquiry",
  srd = "",
}) => {
  try {
    // 1. Get campaign SRD from URL if not explicitly supplied
    let campaignSrd = srd;
    if (!campaignSrd && typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      campaignSrd = urlParams.get("srd") || urlParams.get("utm_campaign") || "";
    }

    // 2. Prepare query parameters in exact format expected by Sell.do
    const params = new URLSearchParams();
    params.append("sell_do[form][lead][name]", (name || "").trim());
    params.append("sell_do[form][lead][email]", (email || "").trim());
    params.append("sell_do[form][lead][phone]", (phone || "").trim());
    params.append("api_key", SELL_DO_API_KEY);
    params.append("sell_do[form][note][content]", (note || "Website Lead").trim());
    if (campaignSrd) {
      params.append("sell_do[campaign][srd]", campaignSrd);
    }

    const fullUrl = `${SELL_DO_ENDPOINT}?${params.toString()}`;

    // 3. Dispatch using multiple reliable channels:
    // A) Image beacon: browser performs direct GET without CORS constraints
    if (typeof window !== "undefined") {
      try {
        const beacon = new Image();
        beacon.src = fullUrl;
      } catch (e) {
        console.warn("Sell.do Image beacon dispatch error:", e);
      }
    }

    // B) Fetch POST with mode: 'no-cors' so client gets no CORS preflight halt
    try {
      await fetch(fullUrl, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });
    } catch (postError) {
      // C) Fallback Fetch GET if POST is rejected by client networking
      try {
        await fetch(fullUrl, {
          method: "GET",
          mode: "no-cors",
        });
      } catch (getError) {
        console.warn("Sell.do fetch fallback error:", getError);
      }
    }

    // Persist verified info in localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("phoneVerified", "true");
      if (phone) localStorage.setItem("userPhone", phone);
      if (name) localStorage.setItem("userName", name);
      if (email) localStorage.setItem("userEmail", email);
    }

    return { success: true };
  } catch (error) {
    console.error("Sell.do Lead Submission Failed:", error);
    return { success: false, error };
  }
};

