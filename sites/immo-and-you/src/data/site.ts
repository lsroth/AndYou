import type { BrandConfig } from "@and-you/design-system/components/BaseLayout.astro";

// TODO: Platzhalter vor Go-Live ersetzen (siehe docs/05-go-live-prozess.md)
export const contact = {
  region: "[Region]",
  phone: "+49 000 000000",
  email: "kontakt@immo-and-you.de",
  emergencyPhone: "+49 000 0000000", // 24h-Notdienst
  officeHours: "Mo–Fr 9–17 Uhr",
};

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

export const services = [
  {
    slug: "weg-verwaltung",
    title: "WEG-Verwaltung",
    teaser: "Verwaltung von Wohnungseigentümergemeinschaften – transparent und digital.",
    // TODO: konkreter Leistungskatalog
    items: [
      "Durchführung der Eigentümerversammlung inkl. Einladung, Protokoll, Beschlusssammlung",
      "Wirtschaftsplan und Jahresabrechnung",
      "Verwaltung der Erhaltungsrücklage",
      "Instandhaltungsplanung und Beauftragung von Handwerkern",
      "Digitales Eigentümerportal mit allen Dokumenten",
    ],
  },
  {
    slug: "mietverwaltung",
    title: "Mietverwaltung",
    teaser: "Für Sondereigentum (SEV) und ganze Mietshäuser.",
    items: [
      "Mieterkommunikation und Schadensmanagement",
      "Mietinkasso und Mahnwesen",
      "Nebenkostenabrechnung",
      "Mieterwechsel: Übergabe, Kaution, Nachvermietung",
      "Monatliches Reporting für Eigentümer",
    ],
  },
  {
    slug: "gewerbeverwaltung",
    title: "Gewerbeverwaltung",
    teaser: "Verwaltung von Gewerbe- und gemischt genutzten Objekten.",
    items: [
      "Gewerbemietverträge und Indexanpassungen",
      "Betriebskostenabrechnung nach Gewerbemietrecht",
      "Technisches Objektmanagement",
      "Reporting nach Ihren Anforderungen",
    ],
  },
];
