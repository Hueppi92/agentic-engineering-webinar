# 🎄 Adventskalender-Quiz

Ein digitaler Adventskalender mit 24 gemischten Türchen. Hinter jedem Türchen wartet eine
weihnachtliche Aufgabe; gelöste Türchen schalten das nächste frei, hinterlassen eine kleine
Belohnung und führen am 24. zu einem weihnachtlichen Finale.

Gebaut mit **HTML, CSS und JavaScript** — ohne Build-Step, ohne Server und ohne Backend.

## Starten

`index.html` im Browser öffnen (Doppelklick). Das Spiel läuft direkt über `file://`; es muss kein
Server gestartet und nichts installiert werden.

## Spielen

- Es ist immer genau ein Türchen spielbar; verriegelte Türchen sind nicht anklickbar.
- Eine richtig gelöste Aufgabe öffnet das Türchen dauerhaft und schaltet das nächste frei.
- Gelöste Türchen lassen sich erneut anklicken, um die Belohnung noch einmal anzusehen.
- Türchen 24 löst das große Finale aus; ein erneuter Klick auf die 24 öffnet es wieder.
- Der Fortschritt und die gemischte Türchen-Reihenfolge bleiben nach einem Reload erhalten.
- Der Button **„Fortschritt zurücksetzen“** startet ein neues Spiel inklusive neuer Mischung.

## Aufgaben-Typen

| Typ | Anzahl | Bedienung |
| --- | --- | --- |
| `mc` | 15 | Eine von vier Antworten anklicken |
| `text` | 7 | Antwort eintippen und mit Enter oder „Antwort prüfen“ bestätigen |
| `speedclick` | 2 | Fünf Symbole in der angezeigten Ziel-Reihenfolge anklicken |

- Bei Textantworten zählen Groß-/Kleinschreibung, Leerzeichen, Umlaute und ein führender Artikel
  nicht; gültige Varianten stehen in `data.js`.
- `speedclick` hat **kein Zeitlimit** und ist per Tastatur bedienbar. Eine falsche Reihenfolge setzt
  den Fortschritt zurück.
- Nach drei Fehlversuchen erscheint ein Tipp; bei `speedclick` wird zusätzlich das nächste erwartete
  Symbol hervorgehoben.
- X und Escape schließen den Aufgaben-Dialog jederzeit, ohne Nachteil.

## Datums-Logik

`DATE_LOCK_ENABLED` in `config.js` steuert den echten Adventsbetrieb:

- **`false` (Standard):** Der Kalender ist rein sequenziell und sofort komplett durchspielbar —
  ideal für Workshop und Demo.
- **`true`:** Türchen *D* ist frühestens am *D.* Dezember spielbar. Verpasste Tage lassen sich der
  Reihe nach nachholen; zukünftige Türchen bleiben verriegelt. Ab dem 24. Dezember bleibt der
  gesamte Kalender zum Nachholen verfügbar. Außerhalb des Dezembers bleibt der Kalender verriegelt.

Zum Aktivieren einfach `DATE_LOCK_ENABLED: true` setzen und die Seite neu laden.

## Projektstruktur

| Datei | Zweck |
| --- | --- |
| `index.html` | Grundgerüst, Kalender, Aufgaben-Dialog, Finale |
| `styles.css` | Design (rotes Filz-Theme mit Ziernaht), responsive Layout, Animationen |
| `config.js` | Laufzeit-Konfiguration (Storage-Key, Türchenzahl, Datums-Toggle) |
| `data.js` | Alle 24 Aufgaben, Hinweise, Ziel-Reihenfolgen und Belohnungen |
| `app.js` | Spiellogik, Datums-Freischaltung, Rendering, Persistenz |

## Inhalte anpassen

Alle sichtbaren Inhalte stehen in `data.js`.

**Multiple Choice:**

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

**Texteingabe:**

```js
{
  day: 8,
  type: "text",
  question: "…",
  answers: ["vier", "4"],
  placeholder: "Zahl als Wort oder Ziffer",
  hint: "…",
  rewardEmoji: "🕯️",
  rewardShort: "Advent",
  reward: "…",
}
```

**Reihenfolge-Spiel:**

```js
{
  day: 12,
  type: "speedclick",
  question: "…",
  instruction: "Klicke die Symbole in dieser Reihenfolge an:",
  sequence: [
    { emoji: "🎁", label: "Geschenk" },
    { emoji: "⭐", label: "Stern" },
  ],
  hint: "…",
  rewardEmoji: "🎊",
  rewardShort: "Kugelglanz",
  reward: "…",
}
```

`correctIndex` ist der nullbasierte Index der richtigen Antwort. `hint` erscheint nach drei
Fehlversuchen.

## Persistenz

Der Fortschritt liegt ausschließlich lokal im Browser unter dem Schlüssel
`adventskalender.progress.v1`. Gespeichert werden die gelösten Türchen und die gemischte
Reihenfolge. Bei ungültigen oder beschädigten Daten startet das Spiel sauber neu.

## Hosting

Alle Pfade sind relativ, es gibt keine Server- oder Build-Abhängigkeit. Der Ordner kann daher
unverändert auf statischem Webspace (z. B. GitHub Pages) veröffentlicht werden.

## Umfang

Epic 1 (Kalender & Quiz-Kern) und Epic 2 (Datums-Logik, Text-/Speedclick-Aufgaben, Finale) sind
umgesetzt. Accounts/Profile (Epic 3) sind bewusst nicht Teil dieses Projekts.
