# 0001 - MVP architecture for the firework battery

## Status

Akzeptiert

## Kontext

Die Sylvester-Batterie wird als bewusst kleiner 1-Stunden-MVP gebaut: 12 Stufen, Multiple-Choice,
Belohnungen, Persistenz und ein schlankes Finale. Datums-/Countdown-Logik, weitere Aufgabentypen,
Profile und Sound sind gestrichen. Der Workshop-Stack ist Vanilla HTML/CSS/JS ohne Build-Step; das
Spiel soll direkt per `file://` und später statisch gehostet laufen.

## Entscheidung

1. **Klassische Script-Tags, keine Module und kein `fetch`.** `config.js`, `data.js` und `app.js`
   werden per `<script src="…">` eingebunden. Damit funktioniert `index.html` ohne Server und ohne
   CORS-Fallen.
2. **Inhalte als JS-Konstante.** Alle 12 Stufen inklusive Hinweisen und Belohnungen liegen in
   `data.js` (`const STAGES`) und lassen sich ohne UI-Änderung anpassen.
3. **`localStorage`-Schema `sylvester.progress.v1`.** Gespeichert wird nur `version` und
   `ignitedStages`. Beim Laden wird eine zusammenhängende Präfix-Liste 1..n erzwungen; beschädigte
   Daten führen zu einem sauberen Neustart statt zu Lücken in der Batterie.
4. **Vertikale Batterie über DOM-Reihenfolge + `column-reverse`.** Die Stufen werden in
   Spielreihenfolge 1..12 gerendert; CSS dreht die visuelle Anordnung, sodass Stufe 12 oben und
   Stufe 1 unten liegt. Screenreader und Tastatur folgen weiterhin der Spielreihenfolge.
5. **Ein wiederverwendbarer Dialog für Frage und Belohnung.** MC-Fragen werden dynamisch in
   `#answer-options` gerendert; nach korrekter Antwort wechselt derselbe Dialog in die
   Belohnungsansicht. Der Hinweis erscheint nach drei Fehlversuchen.
6. **Finale als eigener `<dialog>`.** Eine CSS/Emoji-Feuerwerksszene mit „Frohes neues Jahr!“ und
   den Buttons „Nochmal spielen“ und „Batterie ansehen“; kein Sound, `prefers-reduced-motion` wird
   respektiert. Stufe 12 öffnet das Finale erneut.
7. **Keine Datums-Logik.** Das Spiel ist jederzeit komplett spielbar; der beim Adventskalender
   verwendete `DATE_LOCK_ENABLED`-Toggle entfällt bewusst.

## Konsequenzen

- **Positiv:** Kein Tooling, sofort lauffähig, klar getrennte Inhalte/Logik, robuste Persistenz,
  statisch hostbar, ein einziger Epic ohne Backend-Abhängigkeit.
- **Negativ:** Klassische Scripts teilen den globalen Namensraum; die Reihenfolge der Script-Tags ist
  verbindlich. Die reduzierte Fassung hat weniger Abwechslung als der ursprüngliche Plan
  (nur MC, kein Countdown, kein Sound) — das ist die bewusste Konsequenz des 1-Stunden-Zuschnitts.
