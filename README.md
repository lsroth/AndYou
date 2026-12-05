# & You – Webseiten der Gruppe

Monorepo für die Webseiten der „& You“-Gruppe. Start mit **Immo & You** (Hausverwaltung).

## Projekt starten

**Voraussetzung:** Node.js 20 oder neuer (`node -v`)

```bash
git clone https://github.com/lsroth/AndYou.git
cd AndYou
npm install        # einmalig
npm run dev        # startet die Seite lokal
```

Dann im Browser öffnen: **http://127.0.0.1:4321** (oder http://localhost:4321).
Inhalte bearbeiten (CMS): **http://127.0.0.1:4321/keystatic** – online unter `/keystatic` der Live-Seite ([Anleitung](docs/07-cms.md)) Änderungen an den Dateien erscheinen sofort, ohne Neuladen. Beenden mit `Strg + C`.

| Befehl | Zweck |
|---|---|
| `npm run dev` | Entwicklungsserver mit Live-Reload |
| `npm run build` | fertige Seite nach `sites/immo-and-you/dist` bauen |
| `npm run preview` | gebaute Seite lokal ansehen (vorher `build`) |

## Wo was liegt

| Pfad | Inhalt |
|---|---|
| `sites/immo-and-you/content/` | Inhalte aus dem CMS (Texte, Kontaktdaten, Leistungen) – [Anleitung](docs/07-cms.md) |
| `sites/immo-and-you/keystatic.config.ts` | welche Felder im CMS pflegbar sind |
| `sites/immo-and-you/src/data/site.ts` | Navigation |
| `sites/immo-and-you/src/pages/` | Seiten (Dateiname = URL) |
| `packages/design-system/` | Farben, Layout, Header/Footer für alle Marken |
| `docs/` | Planung: Konzept, Sitemap, Automatisierung, Tech-Stack, [Go-Live-Prozess](docs/05-go-live-prozess.md), Roadmap, [CMS](docs/07-cms.md) |
