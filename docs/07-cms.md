# 07 – CMS (Keystatic)

Redakteure pflegen Inhalte über **Keystatic** im Browser. Gespeichert wird in Dateien unter `sites/immo-and-you/content/`, versioniert in Git.

| | Online | Lokal |
|---|---|---|
| Adresse | `https://immo-and-you.myloeffel-8fe.workers.dev/keystatic` (später `https://immo-and-you.de/keystatic`) | `http://127.0.0.1:4321/keystatic` nach `npm run dev` |
| Login | Cloudflare Access + GitHub-Konto mit Schreibrecht auf `lsroth/AndYou` | keiner |
| Speichern | Commit auf `main` → Cloudflare baut neu → nach ca. 1–2 Min. live | schreibt direkt in die Dateien, danach selbst committen |

## Was im CMS pflegbar ist

| Bereich | Inhalte |
|---|---|
| Kontakt & Einstellungen | Region, Telefon, E-Mail, Notdienstnummer, Geschäftszeiten |
| Startseite | Überschrift, Einleitung, Eigentümer-/Mieter-Weiche, Vertrauenssignale, Ablauf-Schritte, Aufruf-Text |
| Leistungen | Titel, URL, Reihenfolge, Kurzbeschreibung, Leistungsliste, Fließtext; neue Leistungen anlegen |
| Verwalterwechsel | Überschrift, Einleitung, Schritte, Muster-Beschluss (Text + PDF-Upload) |
| Angebot anfordern | Überschrift, Einleitung, Tally-Formular-ID |
| Service für Mieter | Notfall-Hinweise, Kacheln, Texte der Schadensmeldung, Tally-Formular-ID |
| Einfache Seiten | **Impressum, Datenschutz, Barrierefreiheit**, Über uns; neue Seiten anlegen |

Noch im Code: Navigation (`src/data/site.ts`). Eine neue „Einfache Seite“ ist sofort unter ihrer URL erreichbar, erscheint aber erst in der Navigation, wenn sie dort eingetragen ist.

**Platzhalter finden:** Alles in eckigen Klammern (`[Region]`, `[XXX]`, `[TODO …]`) und die Telefonnummern `+49 000 …` müssen vor dem Launch ersetzt werden.

## Einmalige Einrichtung der Online-Pflege

### 1. GitHub-App anlegen (lokal, ca. 5 Min.)

```bash
cd /Users/lisa/IdeaProjects/andyou/sites/immo-and-you
PUBLIC_KEYSTATIC_STORAGE=github npx astro dev
```

1. `http://127.0.0.1:4321/keystatic` öffnen → **„Create GitHub App“**
2. Name vergeben (z. B. `immo-and-you-cms`). Im Feld für die Online-Adresse (Deployed URL) `https://immo-and-you.myloeffel-8fe.workers.dev` eintragen, dann ist Schritt 2 unten schon erledigt. Bei GitHub bestätigen.
3. Keystatic schreibt die Zugangsdaten in `sites/immo-and-you/.env` (wird **nicht** committet)
4. App auf dem Repo `lsroth/AndYou` installieren. Das muss der Owner des Repos (`lsroth`) tun bzw. bestätigen.
5. Server mit `Strg + C` beenden

### 2. Online-Adresse in der GitHub-App eintragen

GitHub → Settings → Developer settings → GitHub Apps → App → **Callback URL** ergänzen:

```
https://immo-and-you.myloeffel-8fe.workers.dev/api/keystatic/github/oauth/callback
```

Nach dem Launch zusätzlich `https://immo-and-you.de/api/keystatic/github/oauth/callback`.

### 3. Zugangsdaten bei Cloudflare hinterlegen

Werte aus `sites/immo-and-you/.env` übernehmen:

| Wo in Cloudflare | Name | Typ |
|---|---|---|
| Worker → Settings → **Variables and Secrets** | `KEYSTATIC_GITHUB_CLIENT_ID` | Secret |
| ebenda | `KEYSTATIC_GITHUB_CLIENT_SECRET` | Secret |
| ebenda | `KEYSTATIC_SECRET` | Secret |

Der App-Name (`PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`) ist nicht geheim und steht in `sites/immo-and-you/.env.production` im Repo.

Per Kommandozeile (nach `npx wrangler login`): `npx wrangler secret put <NAME>`.

Danach unter *Deployments* neu deployen (oder einen beliebigen Commit pushen).

### 4. Redakteure freischalten

- GitHub-Konto anlegen lassen und als Collaborator (Schreibrecht) zu `lsroth/AndYou` einladen
- E-Mail-Adresse in der Cloudflare-Access-Regel erlauben

## Fehlerbilder

| Meldung | Ursache |
|---|---|
| „CMS noch nicht eingerichtet“ beim Öffnen von `/keystatic` | Secrets bei Cloudflare fehlen oder falsch (Schritt 3), danach neu deployen |
| GitHub meldet „redirect_uri is not associated“ | Callback URL fehlt in der GitHub-App (Schritt 2) |
| „Repo not found“ im CMS | App nicht auf `lsroth/AndYou` installiert oder kein Schreibrecht |

## Technik

- `keystatic.config.ts`: Inhaltsmodell und Speicherort (online GitHub, lokal Dateien)
- `src/lib/content.ts`: liest die Inhalte beim Build
- Alle Seiten sind statisch. Nur `/keystatic` und `/api/keystatic` laufen als Cloudflare Worker (`@astrojs/cloudflare`).
- Nach dem Launch: `/keystatic` auf der Hauptdomain zusätzlich per Cloudflare Access schützen (Pfad-Regel), auch wenn ohne GitHub-Schreibrecht ohnehin nichts gespeichert werden kann.
