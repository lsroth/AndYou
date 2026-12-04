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

Kandidaten (zu prüfen): deutscher/europäischer Static-Hoster mit Git-Anbindung oder eigener Server (z. B. Hetzner) mit Deployment über GitHub Actions. **Entscheidung offen** → als ADR-002 festhalten.

## Ablauf bis zum ersten Go-Live (MVP)

| # | Schritt | Verantwortlich | Status |
|---|---|---|---|
| 1 | Domains registrieren (alle Marken + Varianten) | Geschäftsführung | ☐ |
| 2 | Hoster wählen, AVV abschließen | Tech | ☐ |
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
