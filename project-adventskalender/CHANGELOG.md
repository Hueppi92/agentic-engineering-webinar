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

**Als Nächstes (Epic 2):** Text- und Speedclick-Aufgaben, Datums-Freischaltung über
`DATE_LOCK_ENABLED` und das weihnachtliche Finale am Türchen 24.
