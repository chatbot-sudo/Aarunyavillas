/**
 * Vercel serverless function: forwards a website lead to the Sell.do CRM.
 *
 * Keeps the Sell.do API key on the server (SELL_DO_API_KEY env var) so it is
 * never shipped in the browser bundle, and sends exactly one create request
 * per submission so the client can tell whether it actually succeeded.
 */

const SELL_DO_ENDPOINT = "https://app.sell.do/api/leads/create";

// Sell.do campaign SRD for the Aarunya website. It routes leads to the right
// project/team; a ?srd= in the page URL still overrides it per campaign.
const DEFAULT_SRD = "6affdbe2659e93947bb02747";
const SRD_RE = /^[a-f0-9]{24}$/i;

const NAME_RE = /^[\p{L}\p{M}\s.'-]{2,60}$/u;
const PHONE_RE = /^[6-9]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (value, max) => String(value ?? "").trim().slice(0, max);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Accept both spellings: .env.local and the Vercel project were set up with
  // SELLDO_API_KEY, while .env.example documents SELL_DO_API_KEY.
  const apiKey = process.env.SELL_DO_API_KEY || process.env.SELLDO_API_KEY;
  if (!apiKey) {
    console.error("SELL_DO_API_KEY / SELLDO_API_KEY is not configured");
    return res.status(500).json({ error: "Lead service is not configured" });
  }

  const body = typeof req.body === "string" ? safeParse(req.body) : req.body || {};
  const name = clean(body.name, 60);
  const phone = clean(body.phone, 10);
  const email = clean(body.email, 254);
  const note = clean(body.note, 200) || "Website Lead";
  const requestedSrd = clean(body.srd, 100);
  // utm_campaign is also passed in as srd by the client; only use real SRD ids.
  const srd = SRD_RE.test(requestedSrd) ? requestedSrd : process.env.SELLDO_SRD || DEFAULT_SRD;

  if (!NAME_RE.test(name) || !PHONE_RE.test(phone) || !EMAIL_RE.test(email) || body.consent !== true) {
    return res.status(400).json({ error: "Invalid lead details" });
  }

  // Both CRMs get the lead in parallel. The Mintage webhook never fails the
  // request; Sell.do's result decides what the visitor sees.
  const [sellDo, mintage] = await Promise.all([
    sendToSellDo({ name, email, phone, note, srd, apiKey }),
    sendToMintageCrm({ name, email, phone, note }),
  ]);
  // `mintage` (sent / skipped / failed) is a non-sensitive status that makes
  // the webhook checkable from the browser's network tab.
  return res.status(sellDo.status).json({ ...sellDo.body, mintage });
}

/**
 * Mintage CRM webhook. The full URL (with clientId and token) lives in the
 * MINTAGE_CRM_WEBHOOK_URL env var so the token stays out of the repo; the
 * source is always forced to "mintage-website".
 */
async function sendToMintageCrm({ name, email, phone, note }) {
  const base = process.env.MINTAGE_CRM_WEBHOOK_URL;
  if (!base) {
    console.warn("MINTAGE_CRM_WEBHOOK_URL is not configured; skipping Mintage CRM");
    return "skipped";
  }
  try {
    const url = new URL(base);
    url.searchParams.set("source", "mintage-website");
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        phone,
        countryCode: "+91",
        message: note,
        source: "mintage-website",
        consent: true,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      const text = await response.text().catch(() => "");
      console.error("Mintage CRM webhook rejected lead", response.status, text.slice(0, 300));
      return `failed (${response.status})`;
    }
    return "sent";
  } catch (error) {
    console.error("Mintage CRM webhook failed", error?.message || error);
    return "failed";
  }
}

async function sendToSellDo({ name, email, phone, note, srd, apiKey }) {
  const params = new URLSearchParams();
  params.append("sell_do[form][lead][name]", name);
  params.append("sell_do[form][lead][email]", email);
  params.append("sell_do[form][lead][phone]", phone);
  params.append("sell_do[form][note][content]", note);
  if (srd) params.append("sell_do[campaign][srd]", srd);
  params.append("api_key", apiKey);
  const reply = (status, body) => ({ status, body });

  try {
    const upstream = await fetch(`${SELL_DO_ENDPOINT}?${params.toString()}`, {
      method: "POST",
      signal: AbortSignal.timeout(10000),
    });
    if (!upstream.ok) {
      const text = await upstream.text().catch(() => "");
      console.error("Sell.do rejected lead", upstream.status, text.slice(0, 500));
      return reply(502, { error: "CRM rejected the lead" });
    }
    // Sell.do answers 200 even when it refuses a lead, so read the body. A
    // lead id means it was saved; `error` can then hold only warnings such as
    // "Lead is saved successfully but, Email(...) is already associated...".
    const data = await upstream.json().catch(() => null);
    const errors = Array.isArray(data?.error) ? data.error : data?.error ? [data.error] : [];
    if (!data?.sell_do_lead_id) {
      console.error("Sell.do did not create the lead", JSON.stringify(errors).slice(0, 500));
      return reply(502, { error: "CRM rejected the lead" });
    }
    console.log(
      "Sell.do lead",
      data.sell_do_lead_id,
      data.selldo_lead_details?.lead_already_exists ? "(existing lead, new enquiry added)" : "(new lead)",
      errors.length ? `warnings: ${JSON.stringify(errors).slice(0, 300)}` : ""
    );
    return reply(200, { success: true });
  } catch (error) {
    console.error("Sell.do request failed", error);
    return reply(502, { error: "CRM unreachable" });
  }
}

function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
}
