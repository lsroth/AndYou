# 05 – Go-Live-Prozess

## Umgebungen

| Umgebung | Quelle | URL | Zweck |
|---|---|---|---|
| Lokal | Feature-Branch | `localhost:4321` | Entwicklung |
| Preview | jeder Pull Request | automatische Preview-URL des Hosters | Review durch das Team |
| Staging | Branch `main` | `staging.immo-and-you.de` (Passwortschutz, `noindex`) | Abnahme vor Release |
| Produktion | Git-Tag `vX.Y.Z` bzw. Branch `production` | `immo-and-you.de` | live |

## Git-Workflow

1. Branch von `main`: `feature/<thema>` oder `content/<thema>`
2. Pull Request → automatischer Build + Preview-Deployment
3. Review (mind. 1 Person) → Merge in `main` → Staging aktualisiert sich automatisch
4. Abnahme auf Staging → Release-Tag `vX.Y.Z` → Produktion
5. **Rollback:** vorherigen Tag erneut deployen (beim Hoster ein Klick)

## Hosting

Anforderungen: EU-Rechenzentrum, AVV verfügbar, Preview-Deployments pro PR, kostenloses SSL, Weiterleitungen konfigurierbar.

**Entschieden: Cloudflare** (Worker mit statischen Dateien, das CMS läuft im Worker), verbunden mit dem GitHub-Repo. Konfiguration: `wrangler.jsonc` im Repo-Root. CMS-Secrets: siehe [07 CMS](07-cms.md#3-zugangsdaten-bei-cloudflare-hinterlegen).

| Einstellung im Dashboard | Wert |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Non-production branch deploy command | `npx wrangler versions upload` |
| Root directory | `/` (leer lassen) |
| Preview builds | an (Preview-URL je Branch/PR) |
| Build-Variable bis zum Launch | `PUBLIC_NOINDEX=true` (danach entfernen) |

- Push auf `main` → Produktion, andere Branches → Preview-URL.
- Preview-URLs mit Cloudflare Access schützen. Bis Impressum/Datenschutz fertig sind, auch die Hauptdomain schützen oder noch nicht verbinden.
- Rollback: im Dashboard unter *Deployments* eine frühere Version aktivieren.
- To-do: AVV mit Cloudflare abschließen (Data Processing Addendum im Dashboard), Cloudflare in der Datenschutzerklärung nennen.

## Ablauf bis zum ersten Go-Live (MVP)

| # | Schritt | Verantwortlich | Status |
|---|---|---|---|
| 1 | Domains registrieren (alle Marken + Varianten) | Geschäftsführung | ☐ |
| 2 | Hoster wählen (Cloudflare ✓), AVV abschließen | Tech | ☐ |
| 3 | Inhalte liefern (siehe Sitemap „fehlende Inhalte“) | Team | ☐ |
| 4 | Tally-Formulare bauen (Angebot, Schadensmeldung) | Tech | ☐ |
| 5 | n8n + CRM + Cal.com verbinden, Testläufe | Tech | ☐ |
| 6 | Rechtstexte erstellen und prüfen lassen | Geschäftsführung / Anwalt | ☐ |
| 7 | Staging-Abnahme anhand der Checkliste unten | Team | ☐ |
| 8 | DNS umstellen, SSL prüfen, Weiterleitungen | Tech | ☐ |
| 9 | Go-Live + Monitoring 48 h | Tech | ☐ |
| 10 | Google Business Profile, Search Console, Bewertungsprofile | Marketing | ☐ |

## Go-Live-Checkliste

### Recht
- [ ] Impressum vollständig (Gesellschaft, Vertretung, Register, USt-IdNr., **§ 34c GewO-Erlaubnis**, **zuständige Aufsichtsbehörde**, Berufs-/Vermögensschadenhaftpflicht mit Geltungsbereich)
- [ ] Datenschutzerklärung deckt alle eingebundenen Tools ab (Hoster, Tally, Cal.com, n8n, CRM, Analytics)
- [ ] AVVs mit allen Dienstleistern liegen vor
- [ ] Keine Cookies/Tracker ohne Einwilligung (Tally-/Cal-Embeds prüfen, ggf. Zwei-Klick-Lösung)
- [ ] Erklärung zur Barrierefreiheit; BFSG-Pflicht für das Unternehmen prüfen lassen
- [ ] Bild- und Schriftrechte geklärt (Schriften lokal eingebunden, keine Google-Fonts-CDN)

### Inhalt
- [ ] Keine Platzhalter mehr (`grep -r "TODO\|\[Region\]" sites/`)
- [ ] Notdienstnummer korrekt und klickbar (`tel:`)
- [ ] Rechtschreibung, einheitliche Ansprache

### Technik & SEO
- [ ] Titel + Meta-Description je Seite, Open-Graph-Bild
- [ ] `sitemap.xml`, `robots.txt` (Staging: `noindex`)
- [ ] 301-Weiterleitungen (`immoandyou.de`, `www` → Hauptdomain)
- [ ] 404-Seite
- [ ] Lighthouse ≥ 90 in allen Kategorien (mobil)
- [ ] Barrierefreiheit: Tastaturbedienung, Kontraste, Alt-Texte, Formular-Labels
- [ ] Alle Formulare durchgetestet inkl. Automatisierung (Qualifiziert-, Absage-, Notfall-Fall)
- [ ] Security-Header (HSTS, CSP, X-Content-Type-Options)

### Nach dem Go-Live
- [ ] Uptime-Monitoring aktiv
- [ ] Search Console + Sitemap eingereicht
- [ ] Erste Formular-Leads kontrollieren
- [ ] Retrospektive nach 2 Wochen

## Wiederkehrende Releases

Inhaltliche Änderungen: PR → Preview → Merge → Staging → Tag. Kein direktes Bearbeiten auf Produktion.
