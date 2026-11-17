import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Dev-only: serve the Vercel serverless function in api/lead.js from the Vite
 * dev server, so lead forms work on localhost. In production Vercel runs
 * api/lead.js itself and this plugin is not used.
 */
const devLeadApi = (env) => ({
  name: "dev-lead-api",
  apply: "serve",
  configureServer(server) {
    // Make server-side secrets from .env.local visible to the handler.
    for (const key of ["SELL_DO_API_KEY", "SELLDO_API_KEY"]) {
      if (env[key] && !process.env[key]) process.env[key] = env[key];
    }

    server.middlewares.use("/api/lead", async (req, res) => {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      req.body = Buffer.concat(chunks).toString("utf8");

      // Minimal shim of Vercel's res.status().json() helpers.
      res.status = (code) => {
        res.statusCode = code;
        return res;
      };
      res.json = (data) => {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(data));
      };

      try {
        const { default: handler } = await server.ssrLoadModule("/api/lead.js");
        await handler(req, res);
      } catch (error) {
        console.error("[dev-lead-api]", error);
        res.status(500).json({ error: "Dev lead handler crashed" });
      }
    });
  },
});

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // "" prefix loads all vars (not just VITE_*); they stay server-side here.
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), tailwindcss(), devLeadApi(env)],
  };
});
