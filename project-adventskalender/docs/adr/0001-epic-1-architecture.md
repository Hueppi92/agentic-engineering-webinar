# 0001 - Epic 1 architecture: plain scripts, embedded data, localStorage

## Status

Akzeptiert

## Kontext

Der Workshop-Stack ist Vanilla HTML/CSS/JS ohne Build-Step. Das Spiel soll per Doppelklick über
`file://` laufen und später ohne Umbau auf statischem Hosting funktionieren. Epic 1 braucht eine
Persistenz für gelöste Türchen und eine stabile, gemischte Türchen-Anordnung. Gleichzeitig ist noch
offen, wie die späteren Aufgaben-Typen `text` und `speedclick` in Epic 2 angebunden werden.

## Entscheidung

1. **Klassische Script-Tags statt ES-Module und `fetch`.** `config.js`, `data.js` und `app.js` werden
   per `<script src="…">` eingebunden. Dadurch funktioniert `index.html` direkt über `file://`,
   ohne lokalen Server und ohne CORS-Probleme.
2. **Inhalte als JS-Konstante.** Alle 24 Aufgaben inklusive Hinweisen und Belohnungen liegen in
   `data.js` (`const DOORS`). Inhalte lassen sich ohne UI-Änderung anpassen.
3. **`localStorage`-Schema `adventskalender.progress.v1`.** Gespeichert werden `version`, `order`
   (gemischte Türchen-Reihenfolge) und `solvedDays`. Beim Laden wird die Struktur validiert;
   beschädigte Daten führen zu einem sauberen Neustart statt zu inkonsistentem Zustand.
4. **Fixes Slot-Layout, Türchen 24 immer auf dem größten Platz.** Die 6×8-Rasterplätze sind fest
   definiert. Türchen 24 belegt den großen Finale-Platz; die Tage 1–23 werden per Fisher-Yates auf
   die übrigen Plätze gemischt. Damit bleibt „24 ist das größte Türchen" unabhängig von der Mischung
   garantiert und die Reihenfolge ist über Reloads stabil, weil sie gespeichert wird.
5. **Nativer `<dialog>` für Aufgaben und Belohnungen.** Er liefert Fokus-Trap, Escape-Verhalten und
   Backdrop ohne eigene Overlay-Bibliothek.
6. **Epic 1 liefert 24 Multiple-Choice-Türchen.** Damit ist der Kalender in Epic 1 vollständig von
   1 bis 24 durchspielbar. In Epic 2 werden sieben Türchen auf `text` und zwei auf `speedclick`
   umgestellt; die Datenstruktur und Freischalt-Logik bleiben dabei unverändert.

## Konsequenzen

- **Positiv:** Kein Tooling, kein Server, sofort lauffähig; Inhalte und Logik sind klar getrennt;
  das Spiel ist später statisch hostbar; Persistenz ist robust gegen kaputte Daten.
- **Negativ:** Klassische Scripts teilen den globalen Namensraum — neue globale Bezeichner müssen
  bewusst vergeben werden. Ohne Module gibt es keine Imports; die Reihenfolge der Script-Tags ist
  verbindlich. `data.js` wird mit 24 Fragen relativ groß, bleibt aber überschaubar.
- **Später:** Epic 2 ergänzt die Datums-Logik hinter `DATE_LOCK_ENABLED`, weitere Aufgaben-Typen und
  das Finale, ohne diese Architekturentscheidung zu ändern.
