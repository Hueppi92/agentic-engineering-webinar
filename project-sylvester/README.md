# 🎆 Sylvester-Feuerwerks-Batterie

Ein kleines Sylvester-Spiel im Browser: Eine Feuerwerks-Batterie mit **12 Lunten** wird Stufe für
Stufe gezündet. Jede richtig beantwortete Frage lässt den Funken zur nächsten Stufe springen; an der
Spitze wartet das **Mitternachts-Finale**.

Gebaut mit **HTML, CSS und JavaScript** — ohne Build-Step, ohne Server und ohne Backend.

## Starten

`index.html` im Browser öffnen (Doppelklick). Das Spiel läuft direkt über `file://`; es muss kein
Server gestartet und nichts installiert werden.

## Spielen

- Stufe 1 (unten) ist zu Beginn bereit; alle weiteren Stufen sind verriegelt und nicht anklickbar.
- Eine richtige Antwort zündet die Stufe und schaltet die nächste frei.
- Gezündete Stufen lassen sich erneut anklicken, um die Belohnung noch einmal anzusehen.
- Nach drei Fehlversuchen erscheint ein Tipp; die Stufe bleibt bereit, die nächste verriegelt.
- Stufe 12 löst direkt das Feuerwerks-Finale aus; ein erneuter Klick auf Stufe 12 öffnet es wieder.
- Fortschritt bleibt nach einem Reload erhalten; der Reset-Button startet mit Sicherheitsabfrage neu.
- Im Finale setzt **„Nochmal spielen“** ohne zusätzliche Abfrage zurück; **„Batterie ansehen“**
  schließt das Finale und lässt die gezündete Batterie stehen.

## Aufgaben & Inhalte

Alle 12 Stufen sind Multiple-Choice-Fragen mit vier Antworten rund um Sylvester, Feuerwerk,
Bräuche und Neujahr. Inhalte, Hinweise und Belohnungstexte stehen in `data.js`:

```js
{
  stage: 1,
  type: "mc",
  question: "…",
  options: ["…", "…", "…", "…"],
  correctIndex: 2,
  hint: "…",
  rewardEmoji: "🎇",
  rewardShort: "Erster Funke",
  reward: "…",
}
```

`correctIndex` ist der nullbasierte Index der richtigen Antwort. Der Hinweis erscheint nach drei
Fehlversuchen.

## Persistenz

Der Fortschritt liegt lokal im Browser unter `sylvester.progress.v1`. Gespeichert werden die
gezündeten Stufen; bei ungültigen Daten startet das Spiel sauber neu. Es gibt keinen Server und
keine Profile.

## Projektstruktur

| Datei | Zweck |
| --- | --- |
| `index.html` | Batterie, Aufgaben-Dialog, Finale |
| `styles.css` | Stilisierte Batterie, Animationen, responsive Layout |
| `config.js` | Storage-Key und Stufenzahl |
| `data.js` | 12 Fragen, Hinweise und Belohnungen |
| `app.js` | Spiellogik, Persistenz, Rendering, Finale |

## Umfang

Bewusst als **1-Stunden-MVP** zugeschnitten. Nicht enthalten: Datums-/Countdown-Logik,
`text`-/`speedclick`-Aufgaben, Profile/Accounts, Sound und externe Bilddateien.
Alle Pfade sind relativ; der Ordner kann später unverändert auf statischem Webspace laufen.

## Accessibility

Tastaturbedienung mit sichtbarem Fokus, Zustände über Icon **und** Farbe, `aria-live`-Rückmeldungen,
ausreichender Kontrast und `prefers-reduced-motion` für alle Animationen.
