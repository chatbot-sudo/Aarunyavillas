/**
 * Server-side Sell.do lead submission (Vercel Serverless Function).
 *
 * The Sell.do API key is read from the SELLDO_API_KEY environment variable and
 * NEVER shipped to the browser. The shared logic lives in ./_leadCore.js so the
 * local Vite dev middleware behaves identically.
 *
 * Required setup:
 *   1. Rotate the old key in Sell.do (the previous key was exposed in client code).
 *   2. Add the NEW key as SELLDO_API_KEY in Vercel → Project → Settings → Environment Variables.
 */

import { createSellDoLead, parseLeadBody } from "./_leadCore.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, error: "Method not allowed" });
  }

  const { name, phone, email, note, srd } = parseLeadBody(req.body);
  const result = await createSellDoLead({
    name,
    phone,
    email,
    note,
    srd,
    apiKey: process.env.SELLDO_API_KEY,
  });

  return res
    .status(result.status)
    .json(result.ok ? { success: true } : { success: false, error: result.error });
}
