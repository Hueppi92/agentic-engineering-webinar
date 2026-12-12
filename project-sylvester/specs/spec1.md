# Spec 1 — Projektwahl, Stack & Zeitbudget

## Meta

- **Nummer:** 1
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet
- **Quelle:** `projektbeschreibung/sylvester-plan.md`

## Ausgangslage

Der rohe Workshop-Plan beschreibt eine digitale Sylvester-Feuerwerks-Batterie mit 12 Stufen,
sequenzieller Zündung, Quiz-Aufgaben, Countdown-/Datums-Logik, kleinem Belohnungseffekt je Stufe und
einem großen Mitternachts-Finale. Der Plan sieht zwei Pflicht-Epics und ein optionales Profile-Epic
vor. Die erste Grill-Runde klärt die Wurzel-Entscheidungen; wegen des sehr knappen Zeitbudgets wird
der Umfang in Runde 2 bewusst verkleinert.

## Design-Tree dieser Runde

### Q1 — Gegenstand des Grillens

**Frage:** Welcher Plan bzw. welche Idee soll gehärtet werden?

**Empfohlene Antwort:** Sylvester-Feuerwerk-Batterie — strukturell am nächsten am bereits gebauten Adventskalender, geringste Einstiegshürde.

**Antwort des Nutzers:** **A) Sylvester-Feuerwerk-Batterie.**

### Q2 — Stack & Erfahrungsstand

**Frage:** Bleibt es beim bekannten Setup?

**Empfohlene Antwort:** HTML/CSS/JS ohne Build-Step.

**Antwort des Nutzers:** **A) HTML/CSS/JS ohne Build-Step.**

### Q3 — Zeitbudget & Epic-Umfang

**Frage:** Wie viel Zeit steht noch zur Verfügung?

**Empfohlene Antwort:** 2–3 h, Epic 1 + 2, optionales drittes Epic weglassen.

**Antwort des Nutzers:** **D) Nur 1 h oder weniger — bewusst kleiner zuschneiden; was wegfällt, wird in der nächsten Runde geklärt.**

## Beschlüsse

1. **Projekt:** Sylvester-Feuerwerk-Batterie (`project-sylvester/`).
2. **Stack:** Vanilla HTML/CSS/JS ohne Build-Step, direkt per `file://` lauffähig; kein Backend.
3. **Zeitrahmen:** realistisch **maximal ca. 1 Stunde** — bewusst reduzierter Umfang statt
   unfertiges Pflichtprogramm.
4. **Konsequenz:** Das optionale Profile-Epic (Accounts) entfällt. Die genaue Streichliste
   (Countdown-Logik, Aufgaben-Typen, Finale-Umfang) wird in Runde 2 entschieden.

## Frontier / Nächste Runde

- **MVP-Zuschnitt:** Welche Teile bleiben in der 1-Stunden-Version? Kern-Batterie, Mini-Finale,
  Text-/Speedclick-Aufgaben, Countdown-/Datums-Logik, Profile?
- **Lunten-/Batterie-Design:** stilisierte Batterie oder realistisch? Wie werden die Zustände
  *verriegelt*, *bereit*, *gezündet* sichtbar?
- **Belohnungsdarstellung:** Overlay, Toast oder dauerhaft an der Stufe?
- **Inhalte:** Wer schreibt die Sylvester-Fragen und Belohnungstexte?
- **Persistenz/Reset:** `localStorage` und Sicherheitsabfrage wie beim Adventskalender?
- **Stufenzahl:** bei 12 Stufen bleiben oder für die kurze Zeit reduzieren?

## Änderungsprotokoll

| Spec | Inhalt | Status |
| --- | --- | --- |
| spec1.md | Projektwahl, Stack, Zeitbudget, Streichung Profile-Epic | Antworten eingearbeitet |
