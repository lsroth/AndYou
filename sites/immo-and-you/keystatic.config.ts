import { config, fields, collection, singleton } from "@keystatic/core";

// Inhaltsmodell für Redakteure. Oberfläche: /keystatic (lokal und online)
// Gespeichert wird als Dateien unter content/ (versioniert in Git). Anleitung: docs/07-cms.md
//
// Speicherort:
// - online (Build für Cloudflare): GitHub – jede Speicherung ist ein Commit auf main
// - lokal (npm run dev): direkt in die Dateien. Mit PUBLIC_KEYSTATIC_STORAGE=github lokal GitHub testen.
const useGitHub = import.meta.env.PROD || import.meta.env.PUBLIC_KEYSTATIC_STORAGE === "github";

export default config({
  storage: useGitHub
    ? { kind: "github", repo: { owner: "lsroth", name: "AndYou" }, pathPrefix: "sites/immo-and-you" }
    : { kind: "local" },
  ui: {
    brand: { name: "Immo & You" },
    navigation: {
      Seiten: ["startseite", "leistungen", "verwalterwechsel", "angebot", "service", "seiten"],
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
        ownerTitle: fields.text({ label: "Weiche Eigentümer: Titel", defaultValue: "Ich bin Eigentümer:in" }),
        ownerText: fields.text({ label: "Weiche Eigentümer: Text" }),
        tenantTitle: fields.text({ label: "Weiche Mieter: Titel", defaultValue: "Ich bin Mieter:in" }),
        tenantText: fields.text({ label: "Weiche Mieter: Text" }),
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
    verwalterwechsel: singleton({
      label: "Verwalterwechsel",
      path: "content/verwalterwechsel",
      format: { data: "yaml" },
      schema: {
        title: fields.text({ label: "Überschrift" }),
        intro: fields.text({ label: "Einleitung", multiline: true }),
        steps: fields.array(
          fields.object({
            title: fields.text({ label: "Titel" }),
            text: fields.text({ label: "Text", multiline: true }),
          }),
          { label: "Schritte", itemLabel: (p) => p.fields.title.value },
        ),
        templateTitle: fields.text({ label: "Muster-Beschluss: Überschrift" }),
        templateText: fields.text({ label: "Muster-Beschluss: Text", multiline: true }),
        templateFile: fields.file({
          label: "Muster-Beschluss: PDF (optional)",
          directory: "public/downloads",
          publicPath: "/downloads/",
        }),
      },
    }),
    angebot: singleton({
      label: "Angebot anfordern",
      path: "content/angebot",
      format: { data: "yaml" },
      schema: {
        title: fields.text({ label: "Überschrift" }),
        intro: fields.text({ label: "Einleitung", multiline: true }),
        tallyFormId: fields.text({ label: "Tally-Formular-ID", description: "Leer lassen, solange es noch kein Formular gibt" }),
      },
    }),
    service: singleton({
      label: "Service für Mieter",
      path: "content/service",
      format: { data: "yaml" },
      schema: {
        title: fields.text({ label: "Überschrift Service-Seite" }),
        emergencyNotice: fields.text({
          label: "Notfall-Hinweis",
          description: "Die Notdienstnummer wird automatisch dahinter angezeigt (aus „Kontakt & Einstellungen“)",
          multiline: true,
        }),
        gasWarning: fields.text({ label: "Hinweis bei Gasgeruch", multiline: true }),
        tiles: fields.array(
          fields.object({
            title: fields.text({ label: "Titel" }),
            text: fields.text({ label: "Text" }),
            href: fields.text({ label: "Link (optional)", description: "z. B. /service/schaden-melden – leer = noch nicht verfügbar" }),
          }),
          { label: "Kacheln", itemLabel: (p) => p.fields.title.value },
        ),
        damageIntro: fields.text({ label: "Schaden melden: Einleitung", multiline: true }),
        emergencyExamples: fields.text({ label: "Schaden melden: Beispiele für Notfälle", multiline: true }),
        damageFormHint: fields.text({ label: "Schaden melden: Hinweis über dem Formular", multiline: true }),
        tallyFormId: fields.text({ label: "Schaden melden: Tally-Formular-ID", description: "Leer lassen, solange es noch kein Formular gibt" }),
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
