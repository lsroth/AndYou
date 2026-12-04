# 04 – Tech-Stack

| Baustein | Wahl | Alternative | Begründung |
|---|---|---|---|
| Webseite | **Astro** (statische Seiten, Monorepo) | Webflow, WordPress + Bricks | Siehe [ADR-001](entscheidungen/ADR-001-astro-statt-webflow-wordpress.md) |
| Design-System | `packages/design-system` (CSS-Tokens + Astro-Komponenten) | – | Einmal bauen, für jede Marke wiederverwenden |
| Hosting | offen: EU-Static-Hosting | siehe [05 Go-Live](05-go-live-prozess.md#hosting) | Günstig, schnell, DSGVO-tauglich |
| Formulare | **Tally.so** (eingebettet) | Typeform, eigene Formulare | Bedingte Logik, Datei-Upload, Webhooks |
| Automatisierung | **n8n** (selbst gehostet, DE) | Make.com | DSGVO, keine Kosten pro Ausführung |
| CRM | offen: HubSpot oder Pipedrive | – | Entscheidung nach Vertriebsprozess |
| Terminbuchung | **Cal.com** | Calendly | Open Source, EU-Hosting möglich |
| Verwaltersoftware + Portal | offen: Domus, ImmoWare24, Objego, Casavi, Matera | – | Früh prüfen, Portal kommt als `portal.immo-and-you.de` |
| Analytics | cookieless (z. B. Plausible, Matomo ohne Cookies) | – | Kein Cookie-Banner-Zwang für Analytics |
| Inhaltspflege (optional, Phase 2) | Headless-CMS (z. B. Decap CMS, Storyblok) | – | Falls Nicht-Entwickler Inhalte pflegen sollen |

## Offene Entscheidungen

- [ ] Hosting-Anbieter
- [ ] CRM
- [ ] Verwaltersoftware (bestimmt Portal + Ticket-Integration)
- [ ] Braucht das Team ein CMS zur Inhaltspflege ab Tag 1?
