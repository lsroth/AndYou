# 07 – CMS (Keystatic)

Redakteure pflegen Inhalte über **Keystatic**, eine Bearbeitungsoberfläche im Browser. Gespeichert wird in Dateien unter `sites/immo-and-you/content/`, die wie der Code in Git versioniert sind.

## Lokal bearbeiten (Stand heute)

1. `npm run dev` im Projektordner
2. **http://127.0.0.1:4321/keystatic** öffnen
3. Bearbeiten → **Speichern** → Änderung ist sofort unter http://127.0.0.1:4321 sichtbar
4. Änderungen per Git committen und pushen (ab Phase „Online-Pflege“ macht das Keystatic selbst)

## Was im CMS pflegbar ist

| Bereich | Inhalte | Datei(en) |
|---|---|---|
| Kontakt & Einstellungen | Region, Telefon, E-Mail, Notdienstnummer, Geschäftszeiten | `content/einstellungen.yaml` |
| Startseite | Überschrift, Einleitung, Vertrauenssignale, Ablauf-Schritte, Aufruf-Text | `content/startseite.yaml` |
| Leistungen | Titel, URL, Reihenfolge, Kurzbeschreibung, Leistungsliste, Fließtext; neue Leistungen anlegen | `content/leistungen/*.mdoc` |
| Einfache Seiten | Über uns, Impressum, Datenschutz, Barrierefreiheit; neue Seiten anlegen (`/<url>`) | `content/seiten/*.mdoc` |

Noch im Code (bei Bedarf ins CMS verschieben): Navigation (`src/data/site.ts`), Verwalterwechsel, Service-Seiten, Texte der Eigentümer-/Mieter-Weiche.

> Eine neue „Einfache Seite“ ist sofort unter ihrer URL erreichbar, erscheint aber erst in der Navigation, wenn sie in `src/data/site.ts` eingetragen wird.

## Technik

- `keystatic.config.ts` – Inhaltsmodell (welche Felder es gibt)
- `src/lib/content.ts` – liest die Inhalte beim Build
- Das CMS ist nur im Dev-Server aktiv. Die veröffentlichte Seite bleibt rein statisch, ohne Admin-Bereich und ohne Server.

## Online-Pflege (nächster Schritt, abhängig von Hosting-Entscheidung)

Damit Redakteure ohne lokale Installation arbeiten können:

1. Storage in `keystatic.config.ts` auf `{ kind: "github", repo: "lsroth/AndYou" }` umstellen.
2. Einen kleinen Server-Teil für `/keystatic` bereitstellen: Astro-Adapter des gewählten Hosters, das CMS z. B. unter `cms.immo-and-you.de`. Die öffentliche Seite bleibt statisch.
3. GitHub-App anlegen (Keystatic führt beim ersten Aufruf durch die Einrichtung), Secrets beim Hoster hinterlegen: `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.
4. Jede Person, die Inhalte pflegt, braucht ein GitHub-Konto mit Zugriff auf das Repo.
5. Workflow: Redakteur speichert im CMS → Commit/Branch in GitHub → Preview/Staging → Freigabe → live (siehe [05 Go-Live-Prozess](05-go-live-prozess.md)).
