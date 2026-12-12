# Changelog

## [2026-12-12]

### Epic 1 — Kalender & Quiz-Kern

- 24 gemischte Türchen im unregelmäßigen Kalender-Grid; Türchen 24 ist als großes Finale hervorgehoben
- Sequenzielle Freischaltung: nur das nächste Türchen ist spielbar
- Multiple-Choice-Aufgaben mit freundlicher Rückmeldung und Tipp nach drei Fehlversuchen
- Belohnung als Overlay und dauerhaft sichtbar auf der gelösten Kachel
- Gelöste Türchen lassen sich erneut anklicken, um die Belohnung noch einmal anzusehen
- Fortschritt und Türchen-Reihenfolge bleiben nach einem Reload erhalten
- Reset-Button mit Sicherheitsabfrage; beim Neustart wird neu gemischt
- Winter-Design, responsive für Handy, Tablet und Desktop
- Tastaturbedienung, sichtbare Fokus-Zustände und `aria-live`-Rückmeldungen
- Läuft direkt per `file://` und ist für statisches Hosting vorbereitet

### Epic 2 — Datums-Logik, Mini-Games & Finale

- Sieben Türchen sind jetzt Texteingaben; Groß-/Kleinschreibung, Leerzeichen, Umlaute und ein
  führender Artikel werden tolerant behandelt
- Zwei Türchen sind Reihenfolge-Spiele: fünf Symbole in der angezeigten Ziel-Reihenfolge anklicken,
  ohne Zeitlimit und per Tastatur bedienbar
- Nach drei Fehlversuchen erscheint ein Tipp; beim Reihenfolge-Spiel wird zusätzlich das nächste
  erwartete Symbol hervorgehoben
- Datums-Freischaltung über `DATE_LOCK_ENABLED` in `config.js`: tägliche Freischaltung im Dezember,
  sequenzielles Nachholen verpasster Tage, zukünftige Türchen bleiben verriegelt
- Großes weihnachtliches Finale am Türchen 24 mit Schneefall, fallenden Kugeln, leuchtendem Baum und
  Stern; „Nochmal spielen“ und „Kalender ansehen“
- Finale und alle Animationen respektieren `prefers-reduced-motion`
- Gelöste Türchen 24 öffnet das Finale erneut

**Umfang:** Epic 1 und Epic 2 sind umgesetzt. Accounts/Profile (Epic 3) sind bewusst nicht Teil
dieses Projekts.

### Theme-Update — rotes Filz

- Adventskalender auf ein rotes Filz-Design umgestellt: Filztextur, Ziernähte an Kacheln und
  Kalenderrahmen, goldene Akzente
- Gelöste Türchen erscheinen als grüne Filz-Kacheln; Finale und Dialoge sind ebenfalls im
  Filz-Look gehalten
