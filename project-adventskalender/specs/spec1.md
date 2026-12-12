# Spec 1 — Projektwahl, Stack & Umfang

## Meta

- **Nummer:** 1
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet
- **Quelle:** `projektbeschreibung/adventskalender-plan.md`

## Ausgangslage

Der rohe Workshop-Plan beschreibt ein digitales Adventskalender-Quiz mit 24 Türchen, sequenzieller
Freischaltung, drei Aufgaben-Typen (`mc`, `text`, `speedclick`), optionalem `shooter`, Datums-Logik
hinter einem Dev-Toggle sowie einem weihnachtlichen Finale am Türchen 24. Der Plan lässt Stack,
Design, Belohnungsdarstellung und Grid-Anordnung bewusst offen. Die erste Grill-Runde klärt die
Wurzel-Entscheidungen, von denen alle weiteren Fragen abhängen.

## Design-Tree dieser Runde

### Q1 — Projektwahl

**Frage:** Welcher der drei Pläne (Adventskalender, Sylvester, tres) soll gehärtet und gebaut werden?

**Empfohlene Antwort:** Adventskalender-Quiz — klarster Epic-1-Zuschnitt, saisonal passend, in 2–3 h realistisch.

**Antwort des Nutzers:** **A) Adventskalender-Quiz.**

### Q2 — Stack & Erfahrungsstand

**Frage:** Auf welchem Niveau wird eingestiegen bzw. welcher Stack wird verwendet?

**Empfohlene Antwort:** HTML/CSS/JS ohne Build-Step, Persistenz über `localStorage`; `json-server` nur bei Accounts-Epic.

**Antwort des Nutzers:** **A) HTML/CSS/JS, kein Build-Step.**

### Q3 — Zeitbudget & Epic-Umfang

**Frage:** Wie viel Zeit steht zur Verfügung und wie weit soll das Projekt gehen?

**Empfohlene Antwort:** 2–3 h Workshop, Epic 1 + 2 vollständig, Epic 3 (Accounts/Profile) bewusst weglassen.

**Antwort des Nutzers:** **A) 2–3 h, Epic 1 + 2, kein Epic 3.**

## Beschlüsse

1. **Projekt:** Adventskalender-Quiz (`project-adventskalender/`).
2. **Stack:** Vanilla HTML/CSS/JS, kein Build-Step, keine ES-Module erforderlich; Persistenz im
   Browser über `localStorage`. Kein Backend für Epic 1/2.
3. **Umfang:** Epic 1 (Kalender & Quiz-Kern) und Epic 2 (Datums-Logik, Mini-Games, Finale) sind
   Pflicht. Epic 3 (Accounts/Profile via json-server) wird **nicht** umgesetzt. Eine spätere
   Erweiterung ist über `/plan-custom-epic` möglich.
4. **Zeitrahmen:** 2–3 h Workshop; Umsetzung erfolgt Epic für Epic mit Review dazwischen.
5. **Konsequenz:** Der `shooter`-Typ bleibt Stretch und wird nur gebaut, wenn Epic 1/2 früh fertig
   sind; Accounts/Profile entfallen vollständig.

## Frontier / Nächste Runde

Die folgenden Entscheidungen sind jetzt Voraussetzung-frei und werden in Runde 2 gestellt:

- Grid-Anordnung: geordnet 1–24 vs. gemischt; falls gemischt, fix pro Spielstand vs. pro Reload.
- Design-Richtung (Stil, Farbwelt, Illustrationen vs. CSS/Emoji).
- Belohnungsdarstellung pro Türchen (Overlay/Toast, Text vs. Animation, Dauer).
- Verteilung der Aufgaben-Typen über die 24 Türchen; Ausgestaltung von `speedclick`.
- Umfang des Finales (Effekte, Dauer, Sound).
- Datenhaltung/Laufzeit: eingebettete JS-Daten (direkt per `file://` spielbar) vs. `fetch` über lokalen Server.
- Reset-Verhalten und Zustand nach dem Finale.
- Inhalt: Wer liefert die 24 Fragen/Belohnungstexte.

## Änderungsprotokoll

| Spec | Inhalt | Status |
| --- | --- | --- |
| spec1.md | Projektwahl, Stack, Umfang, Zeitbudget | Antworten eingearbeitet |
