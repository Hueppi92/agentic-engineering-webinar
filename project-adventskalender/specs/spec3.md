# Spec 3 — Detailentscheidungen & Abschluss des Grillens

## Meta

- **Nummer:** 3
- **Erstellt:** 2026-12-12
- **Status:** Abgeschlossen — gemeinsames Verständnis vom Nutzer bestätigt (2026-12-12)
- **Quelle:** `spec2.md` (Grid, Design, Belohnungen, Laufzeit)

## Ausgangslage

Runde 2 hat die sichtbaren Design- und Verhaltensentscheidungen festgelegt. Runde 3 klärt die
verbleibenden Detailfragen: Stabilität der Mischung, Darstellung gelöster Kacheln, erneutes Ansehen
von Belohnungen, Fehlversuchs-Verhalten, Dialog-Schließen, Türchen 24, Datums-Toggle und Deployment.

## Design-Tree dieser Runde

### Q9 — Mischung fix pro Spielstand

**Frage:** Soll die Türchen-Anordnung einmal pro Spielstand festgeschrieben werden (stabil über Reloads)?

**Empfohlene Antwort:** Ja; beim ersten Laden erzeugen und in `localStorage` speichern; „Nochmal spielen“ mischt neu.

**Antwort des Nutzers:** **Ja.**

### Q10 — Gelöste Kachel

**Frage:** Wie sieht die dauerhafte Belohnungs-Markierung aus?

**Empfohlene Antwort:** A — Emoji + kurzes Wort („🎁 Geschafft“) + „gelöst“-Häkchen; voller Text nur im Overlay.

**Antwort des Nutzers:** **Ja (A).**

### Q11 — Gelöste Türchen erneut anklickbar

**Frage:** Öffnen gelöste Türchen erneut die Belohnung (ohne Spielstandsänderung)?

**Empfohlene Antwort:** Ja, Overlay mit „Weiter“; Klick auf Türchen 24 öffnet das Finale erneut.

**Antwort des Nutzers:** **Ja.**

### Q12 — Falsche Antworten / Hinweise

**Frage:** Wie viele Versuche, welche Hilfe?

**Empfohlene Antwort:** Unbegrenzte Versuche, freundliche Rückmeldung je Fehlversuch; nach 3 Fehlversuchen optionaler `hint` aus `data.js`; bei `speedclick` wird das nächste erwartete Element hervorgehoben; keine automatische Lösung.

**Antwort des Nutzers:** **Ja.**

### Q13 — Quiz-Dialog schließen

**Frage:** Darf der Dialog per X/Escape geschlossen werden?

**Empfohlene Antwort:** Ja, jederzeit; Türchen bleibt offen, kein Nachteil; Fokus zurück auf das Türchen.

**Antwort des Nutzers:** **Ja.**

### Q14 — Türchen 24 und Belohnung

**Frage:** Startet nach dem Lösen von Türchen 24 direkt das Finale (ohne separates Belohnungs-Overlay)?

**Empfohlene Antwort:** Ja; das Finale ist die Belohnung; Kachel wird gelöst markiert; erneuter Klick öffnet das Finale.

**Antwort des Nutzers:** **Ja.**

### Q15 — Datums-Toggle

**Frage:** Reicht eine Code-Konstante `DATE_LOCK_ENABLED = false` ohne UI-Schalter?

**Empfohlene Antwort:** Ja; Default `false`, gut kommentiert und in einer kurzen Projekt-README dokumentiert.

**Antwort des Nutzers:** **Ja.**

### Q16 — Deployment

**Frage:** Nur lokal oder zusätzlich Hosting?

**Empfohlene Antwort:** Nur lokal betreiben, aber hosting-tauglich bauen (relative Pfade, keine Server-Abhängigkeiten); kein Deployment-Setup im Workshop.

**Antwort des Nutzers:** **Ja — lokal lauffähig und zusätzlich ausgelegt für späteres Hosting.**

## Beschlüsse

1. **Mischung:** Türchen-Reihenfolge wird beim ersten Laden einmalig gemischt und in `localStorage`
   gespeichert; stabil über Reloads; „Nochmal spielen“ mischt neu.
2. **Gelöste Kachel:** Emoji + kurzes Wort + „gelöst“-Häkchen; vollständiger Belohnungstext im Overlay.
3. **Erneutes Ansehen:** Gelöste Türchen sind anklickbar und öffnen das Belohnungs-Overlay erneut
   (keine Spielstandsänderung). Türchen 24 öffnet das Finale erneut.
4. **Fehlversuche:** Unbegrenzt; freundliche Rückmeldung; nach 3 Fehlversuchen optionaler `hint`
   (bei `speedclick`: nächstes erwartetes Element hervorheben); keine automatische Lösung.
5. **Dialog:** Schließbar per X und Escape, jeweils ohne Nachteil; Fokus kehrt zum Türchen zurück.
6. **Türchen 24:** Nach korrekter Lösung startet direkt das Finale; kein separates Belohnungs-Overlay.
7. **Datums-Logik:** Ausschließlich über `DATE_LOCK_ENABLED` in `config.js`, Default `false`,
   dokumentiert in der Projekt-README; kein UI-Schalter.
8. **Deployment:** Läuft lokal per `file://`; alle Pfade relativ; keine Server-Abhängigkeit; damit
   später ohne Umbau auf statischem Hosting (z. B. GitHub Pages) nutzbar. Kein Deployment-Setup
   im Workshop-Umfang.

## Konsolidierte Gesamt-Spec (Kurzfassung)

- **Ziel:** 24 Türchen, gemischt und unregelmäßig angeordnet (24 größte Kachel), sequenzielle
  Freischaltung, Belohnung je Türchen, Finale am 24., Fortschritt persistent, Reset möglich.
- **Stack:** Vanilla HTML/CSS/JS ohne Build-Step; `data.js` mit 24 Aufgaben; `localStorage`
  (`adventskalender.progress.v1`); direkt per `file://` lauffähig.
- **Aufgaben:** ca. 15× `mc`, 7× `text`, 2× `speedclick` (Türchen 12, 20); `shooter` entfällt.
- **Design:** „Gemütliche Winternacht“ (Nachtblau/Petrol, Gold/Kupfer, Creme, Schnee, CSS/SVG + Emoji,
  keine externen Bilddateien), responsive, WCAG-2.1-AA-Vorgaben aus dem Plan.
- **Datums-Logik:** `DATE_LOCK_ENABLED` (Default `false`); bei `true` Türchen bis heute, verpasste Tage
  der Reihe nach nachholbar, zukünftige verriegelt.
- **Finale:** DOM/CSS-Animation (~10–15 s, loopend) mit Schneefall, Kugeln, Baum/Stern, Gruß; Buttons
  „Nochmal spielen“ und „Kalender ansehen“; kein Sound; `prefers-reduced-motion` respektiert.
- **Inhalte:** Der Agent schreibt alle Fragen, Hinweise und Belohnungstexte auf Deutsch.
- **Nicht im Umfang:** Accounts/Profile (Epic 3), `shooter`, Sound, Deployment-Einrichtung.

## Frontier / Nächste Runde

**Leer.** Alle Zweige des Design-Baums wurden besucht; es bleiben keine offenen
Nutzer-Entscheidungen. Das gemeinsame Verständnis wurde am 2026-12-12 bestätigt; die Umsetzung
startet mit `/implement-spec`.

## Änderungsprotokoll

| Spec | Inhalt | Status |
| --- | --- | --- |
| spec1.md | Projektwahl, Stack, Umfang, Zeitbudget | Antworten eingearbeitet |
| spec2.md | Grid, Design, Belohnungen, Mini-Games, Finale, Laufzeit, Reset, Inhalte | Antworten eingearbeitet |
| spec3.md | Detailentscheidungen, konsolidierte Gesamt-Spec, Frontier leer | Antworten eingearbeitet |
