# ADR-001: Astro statt Webflow / WordPress

- **Status:** Vorgeschlagen (Freigabe durch das Team ausstehend)
- **Datum:** 2026-12-04

## Kontext

Das Ausgangskonzept empfiehlt Webflow oder WordPress (Elementor/Bricks). Anforderungen:
- mehrere Marken mit gemeinsamem Design-System, später klonbar
- versioniert in Git, nachvollziehbarer Go-Live-Prozess
- DSGVO, schnelle Ladezeiten, niedrige laufende Kosten
- Formulare/Automatisierungen laufen ohnehin über externe Tools (Tally, n8n)

## Entscheidung

Statische Webseiten mit **Astro** in einem **Monorepo**: ein gemeinsames Design-System-Paket, eine Astro-Seite pro Marke/Domain.

## Konsequenzen

**Vorteile**
- Design-System als echtes, versioniertes Paket: Änderungen wirken auf alle Marken.
- Jede Änderung läuft über Git → Review, Preview-Deployment, Rollback.
- Kein Server, keine Plugins, keine Sicherheitsupdates wie bei WordPress; kein Abo wie bei Webflow.
- Sehr gute Performance (Core Web Vitals, SEO).

**Nachteile / Risiken**
- Inhalte ändern erfordert ohne CMS Entwicklerkenntnisse → bei Bedarf Git-basiertes CMS (Decap) oder Headless-CMS nachrüsten.
- Kein visueller Editor für Marketing.

## Nachtrag 2026-12-05

Der Nachteil „keine Inhaltspflege ohne Entwickler“ ist durch das Git-basierte CMS **Keystatic** behoben (siehe [07 CMS](../07-cms.md)). Offen ist die Online-Pflege, die von der Hosting-Entscheidung abhängt.
