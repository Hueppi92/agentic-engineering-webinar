# 🎄 Adventskalender-Quiz

Ein digitaler Adventskalender mit 24 gemischten Türchen. Hinter jedem Türchen wartet eine
weihnachtliche Multiple-Choice-Frage; gelöste Türchen schalten das nächste frei und hinterlassen
eine kleine Belohnung.

Gebaut mit **HTML, CSS und JavaScript** — ohne Build-Step, ohne Server und ohne Backend.

## Starten

`index.html` im Browser öffnen (Doppelklick). Das Spiel läuft direkt über `file://`; es muss kein
Server gestartet und nichts installiert werden.

## Spielen

- Es ist immer genau ein Türchen spielbar; verriegelte Türchen sind nicht anklickbar.
- Eine richtig beantwortete Frage öffnet das Türchen dauerhaft und schaltet das nächste frei.
- Gelöste Türchen lassen sich erneut anklicken, um die Belohnung noch einmal anzusehen.
- Der Fortschritt und die gemischte Türchen-Reihenfolge bleiben nach einem Reload erhalten.
- Der Button **„Fortschritt zurücksetzen“** startet ein neues Spiel inklusive neuer Mischung.

## Projektstruktur

| Datei | Zweck |
| --- | --- |
| `index.html` | Grundgerüst, Kalender, Dialog |
| `styles.css` | Design („gemütliche Winternacht“), responsive Layout, Accessibility-Zustände |
| `config.js` | Laufzeit-Konfiguration (Storage-Key, Türchenzahl, Datums-Toggle) |
| `data.js` | Alle 24 Fragen, Hinweise und Belohnungen |
| `app.js` | Spiellogik, Rendering, Persistenz |

## Inhalte anpassen

Alle sichtbaren Inhalte stehen in `data.js`. Ein Eintrag sieht so aus:

```js
{
  day: 1,
  type: "mc",
  question: "…",
  options: ["…", "…", "…", "…"],
  correctIndex: 1,
  hint: "…",
  rewardEmoji: "🌿",
  rewardShort: "Mistelglück",
  reward: "…",
}
```

`correctIndex` ist der nullbasierte Index der richtigen Antwort. `hint` erscheint nach drei
Fehlversuchen.

## Persistenz

Der Fortschritt liegt ausschließlich lokal im Browser unter dem Schlüssel
`adventskalender.progress.v1`. Gespeichert werden die gelösten Türchen und die gemischte
Reihenfolge. Bei ungültigen oder beschädigten Daten startet das Spiel sauber neu.

## Datums-Logik

`DATE_LOCK_ENABLED` in `config.js` ist für den echten Adventsbetrieb vorgesehen und wird in Epic 2
mit der Datums-Freischaltung verbunden. Aktuell (Epic 1) spielt der Kalender immer rein sequenziell.

## Hosting

Alle Pfade sind relativ, es gibt keine Server- oder Build-Abhängigkeit. Der Ordner kann daher
später unverändert auf statischem Webspace (z. B. GitHub Pages) veröffentlicht werden.
