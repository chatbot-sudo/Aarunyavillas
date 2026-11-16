import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { createSellDoLead, parseLeadBody } from "./api/_leadCore.js";

// Dev-only: serve POST /api/lead locally so `vite dev` behaves like production
// (where Vercel runs api/lead.js). The key is read server-side from the Vite
// dev process env and is never exposed to the browser.
function devLeadApi(env) {
  return {
    name: "dev-lead-api",
    configureServer(server) {
      server.middlewares.use("/api/lead", (req, res, next) => {
        if (req.method !== "POST") return next();

        let raw = "";
        req.on("data", (chunk) => {
          raw += chunk;
        });
        req.on("end", async () => {
          const { name, phone, email, note, srd } = parseLeadBody(raw);
          const result = await createSellDoLead({
            name,
            phone,
            email,
            note,
            srd,
            apiKey: env.SELLDO_API_KEY,
          });
          res.statusCode = result.status;
          res.setHeader("Content-Type", "application/json");
          res.end(
            JSON.stringify(
              result.ok ? { success: true } : { success: false, error: result.error }
            )
          );
        });
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load all env vars (including non-VITE_ ones) for server-side use only.
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), tailwindcss(), devLeadApi(env)],
  };
});
