# Spec 2 — MVP-Zuschnitt, Design, Inhalte & Persistenz

## Meta

- **Nummer:** 2
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet
- **Quelle:** `spec1.md`

## Ausgangslage

Runde 1 hat Projekt (Sylvester-Feuerwerk-Batterie), Stack (Vanilla HTML/CSS/JS) und ein sehr knappes
Zeitbudget (maximal ca. 1 Stunde) festgelegt. Runde 2 entscheidet, was in dieser kurzen Zeit
tatsächlich gebaut wird und wie Batterie, Belohnungen, Inhalte und Persistenz aussehen.

## Design-Tree dieser Runde

### Q1 — MVP-Zuschnitt

**Frage:** Was bleibt in der 1-Stunden-Version?

**Empfohlene Antwort:** B — Batterie-Kern plus schlankes Mini-Finale; Datums-/Countdown-Logik, `text`/`speedclick` und Profile entfallen.

**Antwort des Nutzers:** **B.**

### Q2 — Batterie-Design

**Frage:** Wie sollen die 12 Stufen aussehen?

**Empfohlene Antwort:** A — stilisiert, vertikal, Nachtblau/Gold, CSS/Emoji; Zustände über Glow, Funken und Asche.

**Antwort des Nutzers:** **A.**

### Q3 — Belohnung pro Stufe

**Frage:** Overlay, Toast oder dauerhafte Markierung?

**Empfohlene Antwort:** A — Overlay mit Spruch/Emoji plus dauerhafte Funken-Marke an der Stufe.

**Antwort des Nutzers:** **A.**

### Q4 — Inhalte

**Frage:** Wer schreibt die 12 Fragen und Belohnungstexte?

**Empfohlene Antwort:** A — der Agent schreibt sie auf Deutsch in `data.js`, inklusive Hinweisen.

**Antwort des Nutzers:** **A.**

### Q5 — Persistenz & Reset

**Frage:** Wie wird der Fortschritt gespeichert?

**Empfohlene Antwort:** `localStorage` unter `sylvester.progress.v1`; Reset mit Sicherheitsabfrage; „Nochmal spielen“ im Finale ohne zusätzliche Abfrage.

**Antwort des Nutzers:** **localStorage.**

### Q6 — Stufenzahl

**Frage:** Bleibt es bei 12 Stufen?

**Empfohlene Antwort:** Ja, 12 Stufen.

**Antwort des Nutzers:** **Ja.**

### Q7 — Epic-Zuschnitt

**Frage:** Ein Epic oder zwei?

**Empfohlene Antwort:** Ein einziges MVP-Epic („Batterie-Kern & Mini-Finale“), ein Review-Punkt am Ende.

**Antwort des Nutzers:** **Ein Epic.**

## Beschlüsse

1. **Umfang:** Ein MVP-Epic mit 12-stufiger Batterie und schlankem Mini-Finale. **Gestrichen:**
   Datums-/Countdown-Logik, `text`- und `speedclick`-Aufgaben, Profile/Accounts.
2. **Batterie:** 12 Stufen vertikal angeordnet (Stufe 1 unten, Stufe 12 oben); Stufe 12 optisch
   hervorgehoben. Stilisierter Look in Nachtblau/Gold mit CSS und Emojis, keine externen Assets.
   Zustände: verriegelt (dunkel + Schloss), bereit (glühende Lunte), gezündet (Funken + Häkchen).
3. **Aufgaben:** Ausschließlich `mc` mit vier Antworten; der Agent schreibt alle 12 deutschen
   Sylvester-Fragen inklusive Hinweisen und individuellen Belohnungstexten.
4. **Belohnung:** Overlay-Dialog mit Spruch/Emoji und „Weiter“; danach bleibt eine Funken-Marke
   dauerhaft an der gezündeten Stufe sichtbar.
5. **Persistenz:** `localStorage` (`sylvester.progress.v1`) speichert die gezündeten Stufen.
   Reset-Button mit Sicherheitsabfrage; im Finale setzt „Nochmal spielen“ ohne zusätzliche Abfrage
   zurück.
6. **Finale:** Einfache CSS/Emoji-Feuerwerksanimation (ca. 5–8 s) mit „Frohes neues Jahr!“ und
   „Nochmal spielen“; erscheint sofort nach dem Lösen von Stufe 12, unabhängig von der Uhrzeit.
7. **Epic-Zuschnitt:** Ein einziges Epic; danach Review und Abschluss.

## Frontier / Nächste Runde

- Soll das Finale **ohne Sound** auskommen (optionaler Countdown-Sound aus dem Plan)?
- Bleiben **gezündete Stufen anklickbar**, um die Belohnung erneut anzusehen?
- Wie soll die **Fehlversuchs-/Hinweis-Logik** aussehen (Hinweis nach wie vielen Versuchen)?
- Zeigt Stufe 12 zusätzlich ein **Belohnungs-Overlay** vor dem Finale, oder startet das Finale direkt?

## Änderungsprotokoll

| Spec | Inhalt | Status |
| --- | --- | --- |
| spec1.md | Projektwahl, Stack, Zeitbudget, Streichung Profile-Epic | Antworten eingearbeitet |
| spec2.md | MVP-Zuschnitt, Design, Inhalte, Persistenz, ein Epic | Antworten eingearbeitet |
