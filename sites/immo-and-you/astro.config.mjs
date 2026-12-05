import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";

// Das CMS (/keystatic) läuft vorerst nur lokal im Dev-Server.
// Die veröffentlichte Seite bleibt rein statisch. Online-Pflege: docs/07-cms.md
const isDev = process.argv.includes("dev");

export default defineConfig({
  site: process.env.SITE_URL ?? "https://immo-and-you.de",
  integrations: [sitemap({ filter: (page) => !page.includes("/keystatic") }), ...(isDev ? [react(), keystatic()] : [])],
  // Fest auf IPv4, sonst lauscht der Dev-Server auf macOS teils nur auf IPv6 (::1)
  // und http://localhost:4321 ist im Browser nicht erreichbar.
  server: { host: "127.0.0.1", port: 4321 },
  // Keystatic nicht von Vite vorbündeln lassen (nutzt das virtuelle Modul astro:env)
  vite: { optimizeDeps: { exclude: ["@keystatic/astro"] } },
});
