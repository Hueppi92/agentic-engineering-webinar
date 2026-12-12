# Spec 3 — Detailentscheidungen & Abschluss des Grillens

## Meta

- **Nummer:** 3
- **Erstellt:** 2026-12-12
- **Status:** Abgeschlossen — gemeinsames Verständnis vom Nutzer bestätigt (2026-12-12)
- **Quelle:** `spec2.md`

## Ausgangslage

Runde 2 hat den MVP-Zuschnitt, das Batterie-Design, die Belohnungen, die Inhalte und die Persistenz
festgelegt. Runde 3 klärt die letzten Detailfragen zu Sound, erneutem Ansehen, Fehlversuchen und
Finale-Ablauf.

## Design-Tree dieser Runde

### Q8 — Sound im Finale

**Frage:** Soll das Finale ohne Sound auskommen?

**Empfohlene Antwort:** Ja, ohne Sound.

**Antwort des Nutzers:** **Ja, ohne.**

### Q9 — Gezündete Stufen anklickbar

**Frage:** Sollen gezündete Stufen die Belohnung erneut öffnen?

**Empfohlene Antwort:** Ja, Overlay nur mit „Weiter“, keine Fortschrittsänderung.

**Antwort des Nutzers:** **Ja.**

### Q10 — Fehlversuche & Hinweise

**Frage:** Wie viele Versuche, wann ein Hinweis?

**Empfohlene Antwort:** Unbegrenzte Versuche; „Blindgänger“-Rückmeldung; Hinweis nach 3 Fehlversuchen.

**Antwort des Nutzers:** **Unbegrenzt + Hinweis.**

### Q11 — Stufe 12 und Finale

**Frage:** Startet nach Stufe 12 direkt das Finale (ohne separates Belohnungs-Overlay)?

**Empfohlene Antwort:** Ja; Stufe 12 wird gezündet markiert, Finale startet sofort; späterer Klick öffnet das Finale erneut.

**Antwort des Nutzers:** **Ja.**

### Q12 — Finale-Buttons

**Frage:** „Nochmal spielen“ und „Batterie ansehen“ oder nur Ersteres?

**Empfohlene Antwort:** A — beide Buttons.

**Antwort des Nutzers:** **Beide.**

## Beschlüsse

1. **Sound:** Kein Sound im Finale.
2. **Gezündete Stufen:** Bleiben anklickbar und öffnen die Belohnung erneut (read-only, nur
   „Weiter“). Stufe 12 öffnet stattdessen das Finale erneut.
3. **Fehlversuche:** Unbegrenzt; jede falsche Antwort zeigt „Blindgänger — versuch es nochmal!“.
   Nach 3 Fehlversuchen erscheint der Hinweis aus `data.js`; die Stufe bleibt bereit, die nächste
   bleibt verriegelt. Keine automatische Lösung.
4. **Finale-Ablauf:** Nach korrekt gelöster Stufe 12 startet das Finale direkt, ohne separates
   Belohnungs-Overlay.
5. **Finale-Buttons:** „Nochmal spielen“ (Reset + neue Runde, ohne zusätzliche Abfrage) und
   „Batterie ansehen“ (Finale schließen, Batterie bleibt gezündet). X/Escape schließen ebenfalls.

## Konsolidierte Gesamt-Spec (Kurzfassung)

- **Ziel:** Digitale Sylvester-Feuerwerks-Batterie mit 12 vertikal angeordneten Stufen (Stufe 1
  unten, Stufe 12 oben und optisch hervorgehoben). Sequenzielle Zündung: nur die nächste Stufe ist
  bereit, verriegelte Stufen sind nicht anklickbar.
- **Stack:** Vanilla HTML/CSS/JS ohne Build-Step; `data.js` für Inhalte; `localStorage`
  (`sylvester.progress.v1`); direkt per `file://` lauffähig und hosting-tauglich (relative Pfade).
- **Design:** Stilisierte Batterie in Nachtblau/Gold, CSS und Emojis, keine externen Assets;
  Zustände verriegelt / bereit / gezündet über Schloss, Glow und Funken; responsive.
- **Aufgaben:** Ausschließlich `mc` mit vier Antworten; 12 deutsche Sylvester-/Neujahrs-Fragen,
  Hinweise und individuelle Belohnungstexte vom Agenten.
- **Belohnung:** Overlay mit Spruch/Emoji und „Weiter“ plus dauerhafte Funken-Marke an der Stufe.
- **Fehlversuche:** Unbegrenzt, freundliche Rückmeldung, Hinweis nach 3 Versuchen.
- **Finale:** Einfache CSS/Emoji-Feuerwerksanimation (ca. 5–8 s), „Frohes neues Jahr!“, ohne Sound;
  erscheint direkt nach Stufe 12; Buttons „Nochmal spielen“ und „Batterie ansehen“.
- **Reset:** Button mit Sicherheitsabfrage; „Nochmal spielen“ im Finale ohne zusätzliche Abfrage.
- **Accessibility:** Tastaturbedienung, sichtbarer Fokus, Zustände nicht nur über Farbe,
  `aria-live`-Rückmeldungen, ausreichender Kontrast, `prefers-reduced-motion` für die Animation.
- **Nicht im Umfang:** Datums-/Countdown-Logik, `text`/`speedclick`, Profile/Accounts, Sound,
  externe Assets, Deployment-Einrichtung.
- **Umsetzung:** Ein einziges MVP-Epic („Batterie-Kern & Mini-Finale“), danach ein Review-Punkt.

## Frontier / Nächste Runde

**Leer.** Alle Zweige des Design-Baums wurden besucht; es bleiben keine offenen
Nutzer-Entscheidungen. Das gemeinsame Verständnis wurde am 2026-12-12 bestätigt; die Umsetzung
startet mit `/implement-spec`.

## Änderungsprotokoll

| Spec | Inhalt | Status |
| --- | --- | --- |
| spec1.md | Projektwahl, Stack, Zeitbudget, Streichung Profile-Epic | Antworten eingearbeitet |
| spec2.md | MVP-Zuschnitt, Design, Inhalte, Persistenz, ein Epic | Antworten eingearbeitet |
| spec3.md | Detailentscheidungen, konsolidierte Gesamt-Spec, Frontier leer | Antworten eingearbeitet |
