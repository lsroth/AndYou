import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";
import cloudflare from "@astrojs/cloudflare";

// Alle Seiten werden beim Build statisch erzeugt.
// Nur das CMS (/keystatic, /api/keystatic) läuft serverseitig als Cloudflare Worker.
export default defineConfig({
  site: process.env.SITE_URL ?? "https://immo-and-you.de",
  adapter: cloudflare({ imageService: "passthrough" }),
  integrations: [sitemap({ filter: (page) => !page.includes("/keystatic") }), react(), keystatic()],
  // Fest auf IPv4, sonst lauscht der Dev-Server auf macOS teils nur auf IPv6 (::1)
  // und http://localhost:4321 ist im Browser nicht erreichbar.
  server: { host: "127.0.0.1", port: 4321 },
  // Keystatic nicht von Vite vorbündeln lassen (nutzt das virtuelle Modul astro:env)
  vite: { optimizeDeps: { exclude: ["@keystatic/astro"] } },
});
