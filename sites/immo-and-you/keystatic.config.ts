import { config, fields, collection, singleton } from "@keystatic/core";

// Inhaltsmodell für Redakteure. Oberfläche: http://127.0.0.1:4321/keystatic
// Gespeichert wird als Dateien unter content/ (versioniert in Git).
export default config({
  // "local": Änderungen werden direkt in die Dateien geschrieben (lokale Entwicklung).
  // Für Online-Pflege später auf { kind: "github", repo: "lsroth/AndYou" } umstellen
  // (siehe docs/07-cms.md).
  storage: { kind: "local" },
  ui: {
    brand: { name: "Immo & You" },
    navigation: {
      Seiten: ["startseite", "leistungen", "seiten"],
      Einstellungen: ["einstellungen"],
    },
  },
  singletons: {
    einstellungen: singleton({
      label: "Kontakt & Einstellungen",
      path: "content/einstellungen",
      format: { data: "yaml" },
      schema: {
        region: fields.text({ label: "Region", description: "Erscheint in Überschriften, z. B. „Hamburg“" }),
        phone: fields.text({ label: "Telefon" }),
        email: fields.text({ label: "E-Mail" }),
        emergencyPhone: fields.text({ label: "24h-Notdienstnummer" }),
        officeHours: fields.text({ label: "Geschäftszeiten" }),
      },
    }),
    startseite: singleton({
      label: "Startseite",
      path: "content/startseite",
      format: { data: "yaml" },
      schema: {
        eyebrow: fields.text({ label: "Dachzeile über der Überschrift" }),
        title: fields.text({ label: "Hauptüberschrift" }),
        lead: fields.text({ label: "Einleitungstext", multiline: true }),
        trust: fields.array(
          fields.object({
            value: fields.text({ label: "Wert (groß)", description: "z. B. „350+“ oder „4,9 ★“" }),
            label: fields.text({ label: "Beschreibung" }),
          }),
          { label: "Vertrauenssignale", itemLabel: (p) => `${p.fields.value.value} – ${p.fields.label.value}` },
        ),
        steps: fields.array(
          fields.object({
            title: fields.text({ label: "Titel" }),
            text: fields.text({ label: "Text" }),
          }),
          { label: "Ablauf-Schritte", itemLabel: (p) => p.fields.title.value },
        ),
        ctaTitle: fields.text({ label: "Text im Aufruf-Band unten" }),
      },
    }),
  },
  collections: {
    leistungen: collection({
      label: "Leistungen",
      path: "content/leistungen/*",
      slugField: "title",
      format: { contentField: "content" },
      columns: ["title", "order"],
      schema: {
        title: fields.slug({ name: { label: "Titel" }, slug: { label: "URL", description: "/leistungen/…" } }),
        order: fields.integer({ label: "Reihenfolge", defaultValue: 1 }),
        teaser: fields.text({ label: "Kurzbeschreibung", multiline: true }),
        items: fields.array(fields.text({ label: "Leistung" }), {
          label: "Das übernehmen wir",
          itemLabel: (p) => p.value,
        }),
        content: fields.markdoc({ label: "Weiterer Text (optional)" }),
      },
    }),
    seiten: collection({
      label: "Einfache Seiten",
      path: "content/seiten/*",
      slugField: "title",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({ name: { label: "Titel" }, slug: { label: "URL" } }),
        description: fields.text({ label: "Beschreibung für Suchmaschinen", multiline: true }),
        content: fields.markdoc({ label: "Inhalt" }),
      },
    }),
  },
});
