/**
 * Shared Sell.do lead logic, used by both the production Vercel function
 * (api/lead.js) and the local Vite dev middleware (vite.config.js) so the two
 * never drift. Files prefixed with "_" are not exposed as Vercel routes.
 *
 * The API key is passed in by the caller (read from the environment) and is
 * never hard-coded or sent to the browser.
 */

const SELL_DO_ENDPOINT = "https://app.sell.do/api/leads/create";

/** Parses a request body that may arrive as an object or a raw JSON string. */
export function parseLeadBody(body) {
  if (typeof body === "string") {
    try {
      return JSON.parse(body);
    } catch {
      return {};
    }
  }
  return body || {};
}

/**
 * Validate and submit a single lead to Sell.do.
 * @returns {Promise<{ok: boolean, status: number, error?: string}>}
 */
export async function createSellDoLead({
  name = "",
  phone = "",
  email = "",
  note = "Website Lead",
  srd = "",
  apiKey,
} = {}) {
  if (!apiKey) {
    console.error("SELLDO_API_KEY is not configured");
    return { ok: false, status: 500, error: "Lead service is not configured" };
  }

  const cleanPhone = String(phone).replace(/\D/g, "");
  if (!String(name).trim() || !/^[6-9]\d{9}$/.test(cleanPhone)) {
    return { ok: false, status: 400, error: "Invalid lead data" };
  }

  const params = new URLSearchParams();
  params.append("sell_do[form][lead][name]", String(name).trim());
  params.append("sell_do[form][lead][email]", String(email).trim());
  params.append("sell_do[form][lead][phone]", cleanPhone);
  params.append("api_key", apiKey);
  params.append(
    "sell_do[form][note][content]",
    String(note).trim() || "Website Lead"
  );
  if (srd) {
    params.append("sell_do[campaign][srd]", String(srd));
  }

  try {
    // One request only, server-to-server (no CORS limits, real response read).
    const resp = await fetch(`${SELL_DO_ENDPOINT}?${params.toString()}`, {
      method: "GET",
    });

    if (!resp.ok) {
      const text = await resp.text().catch(() => "");
      console.error("Sell.do rejected the lead:", resp.status, text.slice(0, 500));
      return { ok: false, status: 502, error: "CRM rejected the submission" };
    }

    return { ok: true, status: 200 };
  } catch (error) {
    console.error("Sell.do submission failed:", error);
    return { ok: false, status: 502, error: "CRM submission failed" };
  }
}
