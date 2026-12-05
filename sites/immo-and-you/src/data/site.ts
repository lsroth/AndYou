import type { BrandConfig } from "@and-you/design-system/components/BaseLayout.astro";

// Struktur der Seite (Navigation). Inhalte pflegen Redakteure im CMS: /keystatic
export const brand: BrandConfig = {
  key: "immo",
  name: "Immo & You",
  nav: [
    { label: "Leistungen", href: "/leistungen" },
    { label: "Verwalterwechsel", href: "/verwalterwechsel" },
    { label: "Für Mieter", href: "/service" },
    { label: "Über uns", href: "/ueber-uns" },
  ],
  cta: { label: "Angebot anfordern", href: "/angebot" },
  legalNav: [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: "/datenschutz" },
    { label: "Barrierefreiheit", href: "/barrierefreiheit" },
  ],
};
