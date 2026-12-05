# 04 – Tech-Stack

| Baustein | Wahl | Alternative | Begründung |
|---|---|---|---|
| Webseite | **Astro** (statische Seiten, Monorepo) | Webflow, WordPress + Bricks | Siehe [ADR-001](entscheidungen/ADR-001-astro-statt-webflow-wordpress.md) |
| Design-System | `packages/design-system` (CSS-Tokens + Astro-Komponenten) | – | Einmal bauen, für jede Marke wiederverwenden |
| Hosting | **Cloudflare** (Workers + statische Dateien) | – | Domain bereits dort, Preview je Branch, siehe [05 Go-Live](05-go-live-prozess.md#hosting) |
| Formulare | **Tally.so** (eingebettet) | Typeform, eigene Formulare | Bedingte Logik, Datei-Upload, Webhooks |
| Automatisierung | **n8n** (selbst gehostet, DE) | Make.com | DSGVO, keine Kosten pro Ausführung |
| CRM | offen: HubSpot oder Pipedrive | – | Entscheidung nach Vertriebsprozess |
| Terminbuchung | **Cal.com** | Calendly | Open Source, EU-Hosting möglich |
| Verwaltersoftware + Portal | offen: Domus, ImmoWare24, Objego, Casavi, Matera | – | Früh prüfen, Portal kommt als `portal.immo-and-you.de` |
| Analytics | cookieless (z. B. Plausible, Matomo ohne Cookies) | – | Kein Cookie-Banner-Zwang für Analytics |
| Inhaltspflege | **Keystatic** (Git-basiert) | Decap CMS, Storyblok | Inhalte bleiben im Repo, kostenlos, siehe [07 CMS](07-cms.md) |

## Offene Entscheidungen

- [ ] CRM
- [ ] Verwaltersoftware (bestimmt Portal + Ticket-Integration)
