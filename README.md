# & You – Webseiten der Gruppe

Monorepo für die Webseiten der „& You“-Gruppe. Start mit **Immo & You** (Hausverwaltung). Später kommen **Real Estate & You** (Makler), **Performance & You** (Coaching) und die Holding **& You GmbH** dazu.

## Struktur

```
docs/                     Planung: Konzept, Sitemap, Automatisierung, Tech-Stack, Go-Live
  entscheidungen/         Architektur-Entscheidungen (ADRs)
packages/design-system/   Gemeinsames Design-System (Tokens, Layout, Komponenten)
sites/immo-and-you/       Webseite immo-and-you.de (Astro)
```

Neue Marke = neuer Ordner unter `sites/`, gleiches Design-System, eigene Akzentfarbe.

## Lokal starten

```bash
nvm use          # Node 20
npm install
npm run dev      # http://localhost:4321
npm run build    # baut alle Seiten nach sites/*/dist
```

## Dokumentation

| Dokument | Inhalt |
|---|---|
| [01 Marken- & Domain-Architektur](docs/01-marken-domain-architektur.md) | Domains, Design-System, Gruppen-Verbindung |
| [02 Sitemap Immo & You](docs/02-sitemap-immo-and-you.md) | Seitenstruktur, Zielgruppen, Inhalte |
| [03 Automatisierungen](docs/03-automatisierungen.md) | Funnel, Schadensmeldung, Self-Service, Cross-Selling |
| [04 Tech-Stack](docs/04-tech-stack.md) | Tools und Begründung |
| [05 Go-Live-Prozess](docs/05-go-live-prozess.md) | Umgebungen, Ablauf, Checklisten |
| [06 Roadmap](docs/06-roadmap.md) | Phasen, Meilensteine, offene Punkte |
