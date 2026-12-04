import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: process.env.SITE_URL ?? "https://immo-and-you.de",
  integrations: [sitemap()],
  // Fest auf IPv4, sonst lauscht der Dev-Server auf macOS teils nur auf IPv6 (::1)
  // und http://localhost:4321 ist im Browser nicht erreichbar.
  server: { host: "127.0.0.1", port: 4321 },
});
