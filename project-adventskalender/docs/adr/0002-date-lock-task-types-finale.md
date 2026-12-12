# 0002 - Date locking, additional task types and finale

## Status

Akzeptiert

## Kontext

Epic 2 ergänzt drei Dinge, die die bisherige Architektur erweitern: die Datums-Freischaltung hinter
`DATE_LOCK_ENABLED`, die Aufgaben-Typen `text` und `speedclick` sowie das weihnachtliche Finale.
Gleichzeitig müssen Epic-1-Verhalten (sequenzielle Freischaltung, Persistenz, Barrierefreiheit) und
die direkte `file://`-Lauffähigkeit erhalten bleiben.

## Entscheidung

1. **Datums-Logik ausschließlich über `DATE_LOCK_ENABLED`.** Der Toggle ist eine Code-Konstante in
   `config.js`, default `false`, ohne UI-Schalter. Bei `true` wird der spielbare Tag aus dem lokalen
   Datum berechnet: Im Dezember entspricht er dem Monatstag (maximal 24); ab dem 24. Dezember bleibt
   der ganze Kalender für die Nachhol-Logik verfügbar; außerhalb des Dezembers ist nichts spielbar.
   Die Freischaltung bleibt sequenziell: `getOpenDay()` liefert nur den nächsten ungelösten Tag,
   wenn er datumsmäßig freigegeben ist. Dadurch ändern sich weder Speicherformat noch
   Freischaltlogik.
2. **Aufgaben-Rendering als Router.** `renderTask()` wählt anhand von `data.type` zwischen
   Multiple-Choice, Texteingabe und Reihenfolge-Spiel. Der Dialog bleibt derselbe; nur der
   Aufgabenbereich (`#task-body`) wird ausgetauscht. Feedback, Hinweis nach drei Fehlversuchen und
   Belohnungs-Overlay bleiben gemeinsam genutzt.
3. **Textantworten werden normalisiert.** Verglichen werden lowercase, ohne Diakritika (Umlaute),
   ohne Satzzeichen, mit zusammengefassten Leerzeichen und ohne führenden Artikel. Gültige
   Varianten stehen explizit als `answers` in `data.js`; das hält die Bewertung nachvollziehbar und
   vermeidet fragile Heuristiken.
4. **`speedclick` ist ein Reihenfolge-Spiel ohne Zeitlimit.** Die Ziel-Reihenfolge wird sichtbar
   angezeigt; die Symbole werden gemischt. Eine falsche Auswahl setzt den Fortschritt zurück.
   Nach drei Fehlversuchen wird das nächste erwartete Symbol hervorgehoben. Das ist fair,
   tastaturbedienbar und WCAG-tauglich; ein Reaktions-Zeitlimit wäre für Workshop und Accessibility
   unnötig riskant.
5. **Finale als eigener `<dialog>`.** Das Finale ist eine eigene Vollbild-Szene mit Schneefall,
   fallenden Kugeln, leuchtendem Baum/Stern und Gruß. Es wird nach dem Lösen von Türchen 24
   geöffnet und kann über die gelöste 24 erneut geöffnet werden. „Nochmal spielen“ setzt den
   Fortschritt ohne zusätzliche Sicherheitsabfrage zurück (bewusste Aktion im Finale), „Kalender
   ansehen“ schließt die Szene. Animationen respektieren `prefers-reduced-motion`.

## Konsequenzen

- **Positiv:** Datums-Logik ist ohne Umbau aktivierbar; ein einziger Dialog deckt alle Aufgaben-Typen
  ab; Textbewertung bleibt wartbar; das Reihenfolge-Spiel ist barrierefrei; das Finale ist vom
  normalen Belohnungsfluss getrennt und wiederverwendbar.
- **Negativ:** `data.js` hat je nach Typ unterschiedliche Felder; das wird in der README dokumentiert
  und durch den Router gekapselt. Die Datums-Logik wird beim Laden bzw. beim nächsten Rendern
  ausgewertet — ein über Mitternacht offen gelassener Tab aktualisiert sich erst nach einem Reload.
- **Nicht geändert:** Speicherformat, keine Server-Abhängigkeit, keine externen Assets oder Sounds.
