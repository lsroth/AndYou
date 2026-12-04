# 03 – Automatisierungen (der eigentliche Zeitgewinn)

Was eine überlastete Hausverwaltung von einer skalierbaren unterscheidet, sind die Prozesse hinter der Webseite. Die Webseite ist der Einstieg, die Automatisierung erledigt den Rest.

## A. Vertrieb & Neukunden-Qualifizierung (Eigentümer) – **MVP**

```
/angebot (Tally-Funnel)
   └─> n8n/Make Webhook
         ├─ passt? ──> CRM-Deal anlegen ──> Weiterleitung Cal.com (15-Min-Erstgespräch)
         │                                   └─ Erinnerung per E-Mail/SMS + PDF-Leistungsinfo
         └─ passt nicht? ──> CRM-Kontakt (Status „abgesagt“) ──> höfliche Absage + Partnerempfehlung
```

**Fragen im Funnel (5–7):** Verwaltungsart · Anzahl Einheiten · Standort (PLZ) · gewünschter Start · aktueller Schmerzpunkt · Kontaktdaten · Einwilligung Datenschutz.

**Qualifizierungsregeln (festzulegen):**
- [ ] Max. Entfernung / PLZ-Gebiete
- [ ] Mindestanzahl Einheiten je Verwaltungsart
- [ ] Partner für Absagen

## B. Schadensmanagement – **MVP (Formular), Phase 2 (Ticket-Integration)**

Geführtes Formular mit bedingter Logik:
1. Kategorie wählen (Heizung, Wasser, Elektrik, Schlüssel, Sonstiges)
2. Pflicht-Upload Fotos/Videos
3. **Notfall-Weiche:** akuter Notfall (Rohrbruch, Gasgeruch, Stromausfall, Heizungsausfall im Winter) → sofort 24h-Notdienstnummer anzeigen, statt ein Ticket für Montagmorgen zu erstellen
4. Kontakt + Objekt/Wohnung

Ablauf danach: Ticket in Verwaltersoftware bzw. Casavi/Facilioo → Eingangsbestätigung mit Ticketnummer → bei Standardfällen Anfrage an hinterlegten Stamm-Handwerker vorbereiten.

> Hinweis: Die Notfall-Weiche zeigt die Nummer **auf der Webseite** schon vor dem Formular an (siehe `/service/schaden-melden`), damit sie auch dann funktioniert, wenn das Formular-Tool ausfällt.

## C. Self-Service für Standard-Dokumente (Mieter) – **Phase 2**

| Anliegen | Umsetzung |
|---|---|
| Zählerstand | Formular + Foto → strukturierte Tabelle / Objekt-Ordner |
| SEPA-Mandat / Bankdaten | Formular + Online-Signatur → PDF → Ablage Buchhaltung |
| Wohnungsgeberbestätigung, Untervermietung, Tierhaltung, Kündigung | Formulare fragen alle rechtlich nötigen Daten ab, kein E-Mail-Ping-Pong |
| FAQ-Assistent (KI) | Chatbot auf Basis von Hausordnungen & Standardprozessen, 24/7 (DSGVO-Prüfung nötig) |

## D. Cross-Selling in der „& You“-Gruppe – **Phase 3**

- **Real Estate & You:** Button „Immobilie bewerten oder verkaufen“ → Lead-Übergabe an die Makler-Gesellschaft **nur mit dokumentierter Einwilligung** (eigene Rechtsperson = eigener Verantwortlicher im Sinne der DSGVO).
- **Performance & You:** Immo & You als lebende Case Study für Digitalisierung.

## Datenschutz-Grundsätze für alle Automatisierungen

- Auftragsverarbeitungsverträge (AVV) mit allen Tools abschließen.
- EU-Hosting bevorzugen (n8n selbst gehostet in DE; Tally: EU-Datenhaltung prüfen).
- Verzeichnis der Verarbeitungstätigkeiten pflegen.
- Formulare nur mit Datenschutzhinweis und, wo nötig, Einwilligung.
