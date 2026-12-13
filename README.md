# Elektro lernen – EEG11B

Quiz-Lern-App fürs Handy zu Elektrotechnik-Grundlagen und Gesellenprüfung Teil 1 (GP1).
Läuft im Browser, lässt sich installieren („Zum Startbildschirm hinzufügen“) und funktioniert offline.

## Updates
Änderungen einfach in dieses Repository hochladen. GitHub Pages veröffentlicht sie in etwa einer Minute.
Die installierte App holt sich die neue Version beim nächsten Öffnen mit Internet automatisch
(der Service Worker in `sw.js` lädt immer zuerst aus dem Netz und nutzt die gespeicherte Kopie nur offline).

## Fragen bearbeiten
Die Fragen stehen in `index.html` in der Liste `const Q=[ … ]`.
Aufbau je Frage: `[Thema, "Frage", ["A","B","C","D"], Index der richtigen Antwort (0–3), "Erklärung"]`.
