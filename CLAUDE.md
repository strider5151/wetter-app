# Wetter App – Landkarte

**Art:** GitHub-Pages-App (seit 06.12.2026). Das öffentliche Repo `strider5151/wetter-app` ist das einzige Original. Kein Artifact, kein Drive.

- **Adresse:** https://strider5151.github.io/wetter-app/
- **Repo:** https://github.com/strider5151/wetter-app (öffentlich, weil Pages kostenlos nur öffentlich geht)
- **Chat-Name:** `Wetter App - Github App` (Abschnitt Github Apps)
- **Stand:** Version 3.1 vom 06.12.2026, Premium-Design im Stil von One UI (Milchglas-Karten, große dünne Temperatur, Leiste wird beim Scrollen zu Milchglas), echte Fotos als Hintergrund

## Regeln

- **Öffentliches Repo:** nichts Persönliches. Kein Wohnort, keine PLZ, keine Koordinaten im Code oder in Dateien. Der Standardort wird beim ersten Start abgefragt (Suche oder „Meinen Standort verwenden“) und nur im Browser gespeichert.
- Eine Datei `index.html` (CSS und JS inline). Dazu `manifest.webmanifest`, `sw.js` (Offline-Speicher), `icons/` und `img/` (Hintergrundfotos).
- Hintergründe: 9 Motive × 4 Lichtstimmungen als `img/<motiv>-<0..3>.jpg` (0 sonnig, 1 bedeckt, 2 Dämmerung, 3 Nacht), 900 × 1600, JPG Qualität 74. Fotos von Pexels (freie Lizenz), `spring-0` aus Canva. Quellen in `img/QUELLEN.md`. Kein Cartoon-Look mehr.
- Bei jeder Änderung `CONFIG.version`/`CONFIG.datum` im Script und den Kommentar im `<head>` hochzählen, in `sw.js` den Namen `CACHE` mitziehen (sonst hängt das Handy an der alten Version).
- Testen: `.claude/launch.json` startet `python -m http.server` auf Port 8791, Handybreite 412 px prüfen.

## Funktionen

- Aktuell: Temperatur, Zustand, Höchst/Tiefst, gefühlt; Detail-Kacheln: gefühlt, Luftfeuchte, Wind mit Kompass und Böen, UV-Index, Regen, Luftdruck
- Stündliche Vorhersage (25 Std., Temperaturkurve, Regen-%), 7 Tage und Woche Mo–So mit Temperatur-Balken
- Kleidungsempfehlung, auch als Figur von hinten
- Eis-kratzen-Hinweis: bei ≤ 0 °C zwischen 4 und 10 Uhr, Aufstehzeit minus 15 Min.
- Sonne und Mond, Fotolicht (Golden/Blaue Stunde), Jahresansicht
- Fotohintergründe nach Jahreszeit (oder fest gewählt), Lichtstimmung nach Sonnenstand und Bewölkung, Regen/Schnee/Nebel als bewegte Ebene darüber
- Zahnrad: Orte, Hintergrund, Als App speichern (Installieren oder Anleitung)

## Code-Namen

- `CONFIG` oben im App-Script (Version, Datum, Cache-Minuten, Eis-Zeitfenster, Vorlauf)
- localStorage: `wx2.locs`, `wx2.active`, `wx2.cache.<id>`, `wx2.scene`, `wx2.tab`, `wx2.wake` (Fallback im Speicher)
- Module: `Solar`, `Scene` (Foto plus Wetterebene, `light()` wählt die Stimmung), `Figure`; Funktionen: `loadWeather`, `clothing`, `renderHero`, `renderDetails`, `renderHourly`, `renderDaily`, `renderIce`, `renderSun`, `renderPhoto`, `renderSet`, `useGeo`
- Fenster über Hash: `#orte`, `#einstellungen`, `#hintergrund`, `#figur`, `#jahr`

## Daten und Dienste

- Open-Meteo (Forecast und Geocoding), PLZ-Suche über zippopotam.us, beide ohne Konto oder Schlüssel
- Sonne und Mond werden lokal berechnet

## Festgelegt

- Golden Hour: Sonne −4° bis +6°; Blaue Stunde: −4° bis −6°
- Wochenansicht Montag bis Sonntag
- Fotorealistische Bilder, Auswahl folgt der Jahreszeit. Lichtstimmung: Sonne unter −6° Nacht, unter 4° Dämmerung, ab 75 % Bewölkung oder Niederschlag bedeckt

## Behoben

- 06.12.2026: Sonnen- und Fotozeiten wurden einen Tag zu spät berechnet (`Solar.ev` nutzte 12 Uhr UTC statt 0 Uhr)

## Offen

- Altes Artifact „Wetter“ (https://claude.ai/artifact/UfF6kYeGV7F6uPpp8Zb1Xy) löschen, wenn die Pages-Version auf dem Handy läuft (Regel „keine Doppelungen“)
- Ältere `wetter.html`-Kopien in Drive und auf dem Handy sind veraltet
- Die Figur (Kleidung) ist noch gezeichnet
- Canva-Kontingent war am 06.12.2026 nach 4 KI-Bildern erschöpft
