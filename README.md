# Português — Vokabeltrainer 🇵🇹

Eine Web-App zum Lernen des **europäischen portugiesischen** (pt-PT) Grundwortschatzes
für die Niveaustufen **A1 und A2** — rund 1.290 Wörter in 43 thematischen Lektionen.

**➡️ [App direkt im Browser öffnen](https://karstenlemler.github.io/portugiesisch-vokabeln/)**
— funktioniert auch auf dem Handy.

Die Web-App braucht kein Konto. Nach dem ersten vollständigen Laden über
HTTPS sind Wörter und Dialoge bei verfügbarem Browser-Cache auch offline
abrufbar. Die Audiofunktionen hängen von Gerät, Browser und Verbindung ab.
Alternativ lässt sich `index.html` lokal öffnen.

## Funktionen

| Modus | Beschreibung |
|---|---|
| **Heute** | Tagesziel mit fünf Antworten, Lernserie, fällige Wiederholungen und Kalenderexport über die Glocke |
| **Dialoge** | Acht Alltagssituationen mit 41 Gesprächspaaren, Satzsuche und Merkliste |
| **Lektionen** | Übersicht aller Lektionen als Kacheln mit eigenem Fortschritt |
| **Lernen** | Wiederholungsabstände nach Trefferzahl, Nachsprechen und Selbstbewertung |
| **Karten** | Klassische Karteikarten zum Durchblättern |
| **Quiz** | Multiple Choice mit vier Antwortmöglichkeiten |
| **Schreiben** | Portugiesische Schreibweise selbst eintippen |
| **Liste** | Durchsuchbare Übersicht mit Fortschrittsanzeige je Wort |

Weitere Merkmale:

- **Audio** für Wörter und Dialoge als einzelne MP3-Hörproben (pt-PT)
- **Beide Abfragerichtungen**: PT → DE und DE → PT
- **Ampel-Fortschritt je Wort**: rot (neu) → orange (zuletzt falsch) → grün wachsend;
  nach 10× richtig gilt ein Wort als gemeistert und wird nicht mehr abgefragt
- Fortschritt, aktive Tage und Merkliste bleiben im jeweiligen Browser (`localStorage`).
- Jede bewertete Karte zählt für das Tagesziel. Die Serie zählt Tage mit mindestens einer Antwort ab dem Update. Ein Fehler kostet keinen bisherigen Treffer.
- Die Kalenderdatei enthält einen täglich wiederkehrenden Termin mit Link zur Tagesrunde. Den Termin im Kalender importieren und dort Benachrichtigungen verwalten.

## Aufbau der Vokabeln

```
Stufe A1  →  25 Lektionen  →  774 Wörter
Stufe A2  →  18 Lektionen  →  518 Wörter
```

Jede Lektion umfasst ein Thema (z. B. „Essen & Trinken", „Beim Arzt") mit
20–80 Wörtern. Gelernt wird immer nur eine Lektion; wahlweise auch eine ganze
Stufe oder alle Vokabeln gemischt.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Oberfläche und Gestaltung |
| `vokabeln.js` | Lektionen und Vokabeldaten |
| `app.js` | Lernmodi, Fortschritt und Sprachausgabe |
| `dialoge.js` | Gesprächspaare und sprachliche Hinweise |
| `reise.js` | Startseite, Trainingsrunden, Dialoge, Sprachübungen und Kalenderexport |
| `portugal.css` | Darstellung für Handy und Desktop |
| `sw.js` | Offline-Kopie der öffentlichen App-Dateien |
| `audio/` | Synthetische Hörproben, nach Anfangsbuchstaben gruppiert |

Alle Dateien einschließlich der Bilder zusammen lassen. Für neue Offline-Versionen
die Cache-Version in `sw.js` erhöhen und gegebenenfalls die Dateiliste ergänzen.

## Vokabeln ergänzen

Neue Wörter kommen in `vokabeln.js` in das Objekt `WORDS`, jeweils der passenden
Lektions-ID zugeordnet:

```js
"a1-11": [
  ["o pão", "das Brot"],
  ["o queijo", "der Käse"]
]
```

Substantive bitte **mit Artikel** (`o` / `a`) erfassen — so wird das Geschlecht
gleich mitgelernt. Beim Schreibmodus darf der Artikel weggelassen werden.
Mehrere gültige Antworten werden mit ` / ` getrennt (z. B. `obrigado / obrigada`).

Für eine neue Lektion zusätzlich einen Eintrag in `LESSONS` anlegen.

## Hinweis zur Aussprache

Die Hörproben wurden lokal mit Piper und dem portugiesischen Sprachmodell
[Tugão (pt-PT)](https://huggingface.co/rhasspy/piper-voices/blob/main/pt/pt_PT/tug%C3%A3o/medium/MODEL_CARD)
erzeugt. Die App lädt pro Wiedergabe nur den jeweiligen Clip. Je nach Browser
und Speicherplatz bleiben bereits gehörte Clips offline verfügbar. Fehlt eine
Datei oder schlägt die Wiedergabe fehl, versucht die App die Gerätestimme
für Portugiesisch (Portugal). Für neue Wörter und Varianten definiert
`clipPath()` in `app.js` den Dateinamen. Beim Ersetzen bestehender Clips
auch den Namen des Audio-Caches in `sw.js` aktualisieren.

Mit **Nachsprechen** lässt sich das Vorbild normal oder langsam abspielen.
Für jede Variante gibt es eine eigene MP3-Datei mit dem Präfix `pt-` oder `slow-`.
**Aufnehmen** nutzt nach Freigabe das Mikrofon für maximal 15 Sekunden.
Die Aufnahme bleibt temporär auf dem Gerät und wird beim Schließen verworfen.
**Gesprochenes prüfen** nutzt separat die optionale Spracherkennung des
Browsers, der dafür Audio an einen Dienst übertragen kann. Verglichen wird die
erkannte Wortfolge. Akzent und Lautbildung werden nicht benotet. Nur die
eigene Bewertung verändert den Lernstand der jeweiligen Gesprächskarte.
