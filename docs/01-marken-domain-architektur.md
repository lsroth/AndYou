# 01 – Marken- & Domain-Architektur

Die Hausverwaltung (Immo & You) legt den Grundstein für eine spätere Holding-Struktur (& You GmbH). Die Webseite ist deshalb von Tag 1 an modular aufgebaut, um einen teuren Relaunch zu vermeiden, sobald weitere Sparten hinzukommen.

## Prinzip: Eigenständige Domains + gemeinsames Design-System

| Marke | Domain (Vorschlag) | Status |
|---|---|---|
| Immo & You (Hausverwaltung) | `immo-and-you.de` (+ `immoandyou.de` als Weiterleitung) | **Start / MVP** |
| & You Gruppe (Holding) | `and-you.de` | sichern |
| Real Estate & You (Makler) | `realestate-and-you.de` | sichern |
| Performance & You (Coaching) | `performance-and-you.de` | sichern |

> **To-do:** Alle Domains sofort registrieren (inkl. Schreibvarianten ohne Bindestrich als 301-Weiterleitung).

### Warum getrennte Domains statt Unterseiten?

- **SEO & Klarheit:** Wer eine Hausverwaltung sucht, will einen Spezialisten – keinen Mix aus Coaching und Maklerei.
- **Rechtliche Trennung:** Jede Gesellschaft (UG/GmbH) braucht ein eigenes Impressum, eigene Datenschutzhinweise und klare Haftungsgrenzen.

### Die Verbindung: das „& You“-Dach

- Alle Seiten nutzen dasselbe **Design-System** (`packages/design-system`): Schriften, Layout-Logik, Komponenten, Tonalität.
- Unterschied pro Sparte: **eigene Akzentfarbe** (CSS-Variable `--brand-accent`, gesetzt über `data-brand`).
- Im Footer: dezenter Hinweis „Ein Unternehmen der & You Gruppe“, später mit **Marken-Switcher**.

## Technische Umsetzung im Repo

```
packages/design-system/src/styles/tokens.css   -> Farben, Abstände, Typo, Akzent je Marke
packages/design-system/src/components/         -> Header, Footer, BaseLayout, Buttons …
sites/<marke>/                                 -> eine Astro-Seite pro Domain
```

Eine neue Marke entsteht durch Kopieren von `sites/immo-and-you`, Anpassen von `brand` und Inhalten und eigenem Deployment auf die eigene Domain.
