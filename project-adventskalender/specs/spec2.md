# Spec 2 — Grid, Design, Belohnungen, Mini-Games, Finale & Laufzeit

## Meta

- **Nummer:** 2
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet
- **Quelle:** `spec1.md` (Projektwahl, Stack, Umfang)

## Ausgangslage

Runde 1 hat Projekt (Adventskalender), Stack (Vanilla HTML/CSS/JS, kein Build-Step) und Umfang
(Epic 1 + 2, kein Accounts-Epic) festgelegt. Runde 2 klärt alle sichtbaren Design- und
Verhaltensentscheidungen, die nun Voraussetzung-frei sind: Grid, Optik, Belohnungen,
Aufgaben-Mix, Finale, Datenhaltung/Laufzeit, Reset und Inhalte.

## Design-Tree dieser Runde

### Q1 — Grid-Anordnung

**Frage:** Gemischt oder geordnet? Falls gemischt: fix pro Spielstand oder pro Reload neu?

**Empfohlene Antwort:** Gemischt, einmal pro Spielstand fest, in `localStorage` gespeichert; offenes Türchen mit Glow/Ring; Türchen 24 bleibt die größte Kachel.

**Antwort des Nutzers:** **Gemischt.**

**Auslegung:** Die Empfehlung „fix pro Spielstand“ wurde nicht widersprochen und gilt als
übernommen. In Runde 3 wird sie zur Sicherheit bestätigt.

### Q2 — Design-Richtung

**Frage:** Welche optische Richtung?

**Empfohlene Antwort:** A — „Gemütliche Winternacht“ (Nachtblau/Petrol, Gold/Kupfer, Creme, Schnee, CSS/SVG + Emoji, keine externen Bilddateien).

**Antwort des Nutzers:** **A.**

### Q3 — Belohnung pro Türchen

**Frage:** Overlay, Toast oder direkt im Türchen?

**Empfohlene Antwort:** A — Overlay-Dialog mit individuellem Text, Emoji, CSS-Effekt und „Weiter“-Button.

**Antwort des Nutzers:** **Mischung aus A und C — Overlay *und* persistent im Türchen.**

**Auslegung:** Nach dem Lösen erscheint das Belohnungs-Overlay (A). Zusätzlich bleibt eine
Belohnungs-Markierung dauerhaft auf der gelösten Kachel sichtbar (C). Details der Kachel-Darstellung
werden in Runde 3 geklärt.

### Q4 — Verteilung der Aufgaben-Typen

**Frage:** Wie werden `mc`, `text`, `speedclick` verteilt? `shooter` planen?

**Empfohlene Antwort:** ca. 15× `mc`, 7× `text`, 2× `speedclick` (Türchen 12, 20), kein `shooter`; Einstieg nur `mc`, ab Türchen 8 `text`; `speedclick` = 5 Elemente in richtiger Reihenfolge, ohne hartes Zeitlimit.

**Antwort des Nutzers:** **Wie vorgeschlagen.**

### Q5 — Finale am 24.

**Frage:** Wie opulent soll das Finale werden?

**Empfohlene Antwort:** DOM/CSS-Animation (~10–15 s, loopend): Schneefall, fallende Kugeln, leuchtender Baum/Stern, Gruß, „Nochmal spielen“ + „Kalender ansehen“; kein Sound; `prefers-reduced-motion` respektieren.

**Antwort des Nutzers:** **Wie vorgeschlagen.**

### Q6 — Datenhaltung & Laufzeit

**Frage:** Direkt per `file://` mit eingebetteten JS-Daten oder lokaler Server mit `fetch`?

**Empfohlene Antwort:** A — `index.html` direkt per `file://`, Aufgaben als JS-Konstante in `data.js` per `<script src>`, kein `fetch`, kein `json-server`; Persistenz `localStorage` unter `adventskalender.progress.v1`.

**Antwort des Nutzers:** **Wie vorgeschlagen (localStorage).**

### Q7 — Reset & Zustand nach dem Finale

**Frage:** Wie funktioniert Reset, was passiert nach dem Finale?

**Empfohlene Antwort:** Reset-Button mit Sicherheitsabfrage; Finale-Overlay mit „Nochmal spielen“ (Reset + Neumischen) und „Kalender ansehen“ (alle Türchen bleiben gelöst).

**Antwort des Nutzers:** **Wie vorgeschlagen.**

### Q8 — Inhalte

**Frage:** Wer schreibt die 24 Fragen und Belohnungstexte?

**Empfohlene Antwort:** A — der Agent schreibt 24 vollständige, deutsche, weihnachtliche Fragen inkl. individueller `reward`-Texte in `data.js`.

**Antwort des Nutzers:** **Wie vorgeschlagen.**

## Beschlüsse

1. **Grid:** 24 Türchen in unregelmäßiger Anordnung, **gemischt**; Türchen 24 ist die größte Kachel;
   das aktuell offene Türchen wird deutlich hervorgehoben. Reihenfolge bleibt über Reload stabil
   (Bestätigung in Runde 3).
2. **Design:** „Gemütliche Winternacht“ — Nachtblau/Petrol, Gold/Kupfer, Creme; Schnee- und
   Glanz-Effekte; CSS/SVG und Emojis statt externer Bilddateien; responsive.
3. **Belohnung:** Overlay-Dialog nach dem Lösen **plus** dauerhafte Belohnungs-Markierung auf der
   gelösten Kachel.
4. **Aufgaben-Mix:** ca. 15× `mc`, 7× `text`, 2× `speedclick` (Türchen 12 und 20); kein `shooter`.
   `speedclick` ist ein Reihenfolge-Spiel ohne hartes Zeitlimit.
5. **Finale:** DOM/CSS-Animation mit Schneefall, fallenden Kugeln, leuchtendem Baum/Stern und Gruß;
   kein Sound; `prefers-reduced-motion` wird unterstützt; Buttons „Nochmal spielen“ und
   „Kalender ansehen“.
6. **Laufzeit:** Kein Build-Step, kein Server; `index.html` läuft direkt per `file://`. Aufgaben und
   Belohnungen liegen in `data.js` als JS-Konstante. Persistenz über `localStorage`
   (`adventskalender.progress.v1`).
7. **Reset:** Button mit Sicherheitsabfrage; Reset mischt neu. Nach dem Finale sind beide Wege
   (Neustart oder Weiter-Ansehen) möglich.
8. **Inhalte:** Der Agent erstellt alle 24 Fragen und Belohnungstexte auf Deutsch.

## Frontier / Nächste Runde

- Bestätigung: Mischung **fix pro Spielstand** (nicht pro Reload)?
- Darstellung der persistenten Belohnung auf der gelösten Kachel (nur Emoji vs. Emoji + Kurztext).
- Sind gelöste Türchen erneut anklickbar (Belohnung noch einmal ansehen)?
- Verhalten bei falscher Antwort: unbegrenzte Versuche, Hinweis nach mehreren Fehlversuchen?
- Darf der Quiz-Dialog per X/Escape geschlossen werden (Türchen bleibt offen, kein Nachteil)?
- Türchen 24: Finale direkt nach korrekter Lösung — ohne separates Belohnungs-Overlay?
- Datums-Toggle: reine Code-Konstante (Default `false`) ohne UI-Schalter?
- Deployment: nur lokal, oder zusätzlich statisches Hosting (z. B. GitHub Pages)?

## Änderungsprotokoll

| Spec | Inhalt | Status |
| --- | --- | --- |
| spec1.md | Projektwahl, Stack, Umfang, Zeitbudget | Antworten eingearbeitet |
| spec2.md | Grid, Design, Belohnungen, Mini-Games, Finale, Laufzeit, Reset, Inhalte | Antworten eingearbeitet |
