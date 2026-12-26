# Wetter App – Landkarte

**Art:** GitHub-Pages-App (seit 06.12.2026). Das öffentliche Repo `strider5151/wetter-app` ist das einzige Original. Kein Artifact, kein Drive.

- **Adresse:** https://strider5151.github.io/wetter-app/
- **Repo:** https://github.com/strider5151/wetter-app (öffentlich, weil Pages kostenlos nur öffentlich geht)
- **Chat-Name:** `Wetter App - Github App` (Abschnitt Github Apps)
- **Stand:** Version 4.4 vom 26.12.2026, Startseite als Dashboard, Flächenfarben nach Jahreszeit, Wetter-Animation (Standard) über den Fotos, Seiten zum seitlichen Wischen, Premium-Design im Stil von One UI, echte Fotos als Hintergrund, Figur als echtes Foto (Pexels, freigestellt), Einstellungen mit Reitern

## Regeln

- **Live schalten immer automatisch:** Nach jeder fertigen Änderung den Pull Request ohne Rückfrage nach `main` übernehmen (Squash-Merge per `gh api`), damit die Pages-Seite aktualisiert. Nicht als Entwurf liegen lassen.
- **Öffentliches Repo:** nichts Persönliches. Kein Wohnort, keine PLZ, keine Koordinaten im Code oder in Dateien. Der Standardort wird beim ersten Start abgefragt (Suche oder „Meinen Standort verwenden“) und nur im Browser gespeichert.
- Eine Datei `index.html` (CSS und JS inline). Dazu `manifest.webmanifest`, `sw.js` (Offline-Speicher), `icons/` und `img/` (Hintergrundfotos).
- Figur: echte Pexels-Fotos von Frauen von hinten/seitlich hinten, ganze Person freigestellt, `fig/<outfit><variante>.webp` (p1 sehr kalt … p8 Regen, `w` = windig). Gesicht/Auge darf nicht erkennbar sein. Kein Einfärben, keine Kleidungsmasken: andere Farben = andere Motive.
- Hintergründe: 10 Motive (spring, summer, autumn, winter, frost = Winter ohne Schnee, city, suburb, fields, river, lighthouse) × 4 Lichtstimmungen als `img/<motiv>-<0..3>.jpg` (0 sonnig, 1 bedeckt, 2 Dämmerung, 3 Nacht), 900 × 1600, JPG Qualität 74. Die Jahreszeiten-Motive haben mehrere Fotos je Stimmung (`<motiv>-<licht>-<n>.jpg`, Anzahl in `VAR` im Scene-Modul), Vorschaubilder in `img/t/`. Fotos von Pexels (freie Lizenz), `spring-0` aus Canva. Quellen in `img/QUELLEN.md`. Kein Cartoon-Look mehr.
- **Fotoregel:** nur Bodenansicht auf Augenhöhe mit Weg/Boden im unteren Bilddrittel, keine Drohnen-/Obersichtfotos, keine Personen. Die Figur steht unten rechts im Bild, sie muss dort glaubwürdig hineinpassen.
- Motivwahl automatisch: Schnee am Ort (`snowWhy`: Schneehöhe ≥ 3 cm, Schneefall ≥ 0,5 cm in 24 h oder aktueller Schneecode) → `winter`; sonst Dez–Feb → `frost`, Mär–Mai `spring`, Jun–Aug `summer`, Sep–Nov `autumn`. Welches Foto: pro Tag wechselnd (`dayPick`), außer fest gewählt.
- Figur wird an das Foto angepasst: `gradeFigure` misst Helligkeit und Farbe im Standbereich und setzt Helligkeit, Sättigung und Farbstich (Multiply über der Figur).
- Bei jeder Änderung `CONFIG.version`/`CONFIG.datum` im Script und den Kommentar im `<head>` hochzählen, in `sw.js` den Namen `CACHE` mitziehen (sonst hängt das Handy an der alten Version). `IMG` (Fotospeicher, bleibt über Versionen) nur hochzählen, wenn ein vorhandenes Bild unter gleichem Namen ersetzt wurde.
- Testen: `.claude/launch.json` startet `python -m http.server` auf Port 8791, Handybreite 412 px prüfen.

## Funktionen

- Updates: `sw.js` lädt die Seite mit `cache:'no-store'` (GitHub Pages cached 10 Min.), und `checkUpdate` in der App vergleicht beim Start und beim Zurückkehren (höchstens alle 10 Min.) die Versionsnummer mit der Seite im Netz und lädt nur bei höherer Nummer einmal neu. Pages braucht nach dem Merge ca. 2 bis 3 Min.

- Zeit und alte Daten: „jetzt“ und „heute“ kommen aus der Uhr am Ort (`nowKey`, `currentIdx`, `todayDS`), nie aus `d.current.time`. Aktuelle Werte immer über `curOf(d)` lesen, nicht `d.current`: Messwerte älter als `CONFIG.altMin` (90 Min.) werden durch die Stundenvorhersage ersetzt, Unbekanntes bleibt `null` und wird als „–“ gezeigt (`num()` prüfen, nie null als 0 rechnen). Hinweis „Offline · Stand 24.12., 18:59 Uhr“ im `#status`. `tick()` lädt jede Viertelstunde von selbst nach; `inflight` erlaubt eine Abfrage pro Ort.

- Sonnenfärbung: `#tint` (CSS `--tc`/`--ta`) färbt Foto und Figur nach Sonnenhöhe (`TINT`, `sunTint` in `applyFx`): golden ab ca. 8°, rötlich um 0°, violett bei −5°, weniger bei Bewölkung. Eigene Dämmerungsfotos gibt es zusätzlich (Licht 2).
- Schnee am Ort: `snowWhy(d)` (Schneehöhe ≥ 3 cm, Schneefall ≥ 0,5 cm in 24 Std. oder Schneecode); der Grund steht im Hintergrund-Reiter neben „Automatisch“. Winterbild ohne Schnee: dort nachsehen, ob ein Foto fest gewählt ist (Automatisch aus).

- Flächenfarben folgen der Jahreszeit des Hintergrundmotivs: `body[data-s=spring|summer|autumn|winter|frost]` setzt `--gs`/`--gd` (Fläche hell/dunkel als RGB), `--base`, `--sh1..3` (Fenster-Verlauf), `--acc`; Zuordnung `SEAS` in `renderScene`. Keine festen Blautöne mehr für Flächen verwenden, immer diese Variablen.

- Startseite = Dashboard (`renderDash`, `#dash`): Kacheln mit Symbolen für Luftfeuchte, Regenchance, Wind, Sonnenaufgang, Sonnenuntergang, nächstes Fotolicht, dazu 4 Stundenwerte im 3-Std-Rhythmus (+3/+6/+9/+12 h). Muss ohne Scrollen auf die Seite passen (geprüft 412×880 und 360×700).

- **Zwei Hintergrundmodi** (Einstellungen > Hintergrund, `wx2.mode` = `anim` Standard | `photo`): *Animation* nutzt nur Fotos ohne sichtbares Wetter (keine „bedeckt“-Fotos, `TAGS` im Scene-Modul schließt Fotos mit Nebel/Schneefall aus; Licht nur sonnig/Dämmerung/Nacht) und legt Wetter als Canvas-Animation `Wx` (`<canvas id="wxc">`, z-index −2: über Foto und Figur, unter allen Flächen) darüber. *Foto* wie bisher (alle Fotos, Wetter im Bild, SVG-Ebene). Neue Fotos mit sichtbarem Wetter in `TAGS` eintragen.
- `Wx`: Wolken, Nebel, Regen mit Bodenspritzern, Schnee, Gewitter (Blitz, Aufhellen), Wind (Böen, Laub/Blüten/Staub je Motiv, Figur wiegt sich per `--sw`); Windrichtung aus `wind_direction_10m`. Stimmung (Helligkeit/Sättigung) per `--mb`/`--ms` auf `#scene` und `#fig`. Pausiert bei Fenstern/Hintergrund, senkt bei Ruckeln selbst die Qualität, Option „Sparsam“ (`wx2.fxq`). „Wetter ausprobieren“ (`DEMO`, `DEMOS`) zeigt jedes Wetter bis „Beenden“. Test: `?dbg` stellt `window.__Wx` bereit.

- Mond (`#moon`, `#moonCap`, `renderMoon`, `placeMoon`, `drawMoon`, `moonState`): nach Sonnenuntergang auf der Startseite, echtes Foto `img/moon.webp` (Vollmondscheibe), Schatten nach berechneter Phase, Neigung wie am Himmel des Ortes. Liegt über dem Hintergrundfoto, unter der Wetter-Animation; Wolken dämpfen ihn, in der Dämmerung blendet er ein. Unter dem Horizont klein und blass. Beschriftung: Phase, Prozent, nächster Auf- oder Untergang; Antippen öffnet „Sonne und Mond“. Dort Mondbild, Auf-/Untergang, nächster Voll- und Neumond. Berechnung in `Solar` (`moonPos`, `moonTimes`, `moonNext`, `bearing`), gegen astronomy-engine geprüft: Auf-/Untergang ±2 Min.
- Hintergrundfotos dürfen keinen eigenen Mond zeigen (sonst zwei Monde); aus `summer-3`, `fields-3`, `suburb-2` wurde er wegretuschiert.

- Aufbau: jedes Thema ist eine eigene Bildschirmseite (Jetzt, Stündlich, 7 Tage, Kleidung, Details, Eis kratzen, Sonne und Mond, Fotolicht), seitlich wischen, unten kleine Symbolleiste. Leere Themen (z. B. Eis ohne Frost) fallen samt Symbol weg. Am PC: Pfeiltasten
- Oben rechts: auf der Startseite Aktualisieren und Zahnrad, auf allen anderen Seiten nur das Home-Symbol
- Nach 3 Minuten ohne Bedienung (`CONFIG.homeAfterMin`) zurück zur Startseite, offene Fenster schließen
- Orte: nur beim ersten Start wird der Ort abgefragt. Der zuletzt angezeigte Ort ist der Startort (pro Gerät). In der Ortsliste: „Anzeigen“ wechselt und macht ihn zum Startort, „Merken“ nimmt ihn nur auf

- Aktuell: Temperatur, Zustand, Höchst/Tiefst, gefühlt; Detail-Kacheln: gefühlt, Luftfeuchte, Wind mit Kompass und Böen, UV-Index, Regen, Luftdruck
- Stündliche Vorhersage (25 Std., Temperaturkurve, Regen-%), 7 Tage und Woche Mo–So mit Temperatur-Balken
- Kleidungsempfehlung, auch als Figur von hinten
- Eis-kratzen-Hinweis: bei ≤ 0 °C zwischen 4 und 10 Uhr, Aufstehzeit minus 15 Min. (steht bei nur einem Frosttag auch im Hinweis der Startseite). Ohne Frost in 7 Tagen fällt die Seite weg
- Stündlich: Satz mit Höchstwert, Tiefstwert der kommenden Nacht und nächstem trockenen Zeitfenster (`dryWindow`)
- Tag- und Nachtsymbol der Tage aus den Stundenwerten (`ix().dn`); Fotolicht zeigt die nächsten 4 Fenster mit Wettersymbol
- Sonne und Mond, Fotolicht (Golden/Blaue Stunde), Jahresansicht
- Fotohintergründe nach Jahreszeit (oder fest gewählt), Lichtstimmung nach Sonnenstand und Bewölkung, Regen/Schnee/Nebel als bewegte Ebene darüber
- Zahnrad: Reiter „Allgemein“ (Orte, Als App speichern), „Farbtypen“ (Figur groß, Auto/Frühling/Sommer/Herbst/Winter, Palette nur zur Anzeige, alle Motive), „Hintergrund“ (alle Fotos, Schalter Automatisch, Licht nach Tageszeit, Foto wechselt täglich; Antippen legt genau ein Foto fest)
- Farbtyp wählt unter den Motiven eines Outfits das mit der passendsten Kleidungsfarbe (Auto = Jahreszeit)
- Aufnahmeort des Hintergrundfotos unten links auf der Startseite (`PLACES`, nur gesicherte Angaben)

## Arbeitsnotizen

- Chronik 06.12.2026: 3.5 Winter ohne Schnee und mehr Fotos, 3.6 Animationsmodus (`Wx`), 3.7 Dashboard-Startseite (`renderDash`), 3.8 Wetterfotos nur bei passendem Wetter (`TAGS`/`okPhoto`), 3.9 kurzer Frost-Hinweis (nur heute/morgen), 4.0 Jahreszeiten-Farben. 26.12.2026: 4.3 Umbau nach vollständiger Begutachtung durch Codex (Offline-Daten, Service Worker, Bildrate, Lesbarkeit, Bedienung), 4.4 Mond am Nachthimmel.
- Ablauf pro Änderung: Branch `main-5ucefj`, `git pull --rebase origin main`, bei Squash-Merges `git reset --hard origin/main` und mit `--force-with-lease` pushen, PR per `gh api`, Squash-Merge, `CONFIG.version`/`datum`, Kopfkommentar und `sw.js` `CACHE` hochzählen.
- Tests: Playwright mit lokalem `python3 -m http.server 8791`, Ort per `localStorage` (`wx2.locs` mit `isDefault:true`, `wx2.active`; Werte als JSON, auch `wx2.scene`). Open-Meteo lieferte zeitweise 429 oder war blockiert: Antwort per `page.route('**/api.open-meteo.com/**')` mit erfundenen Daten ersetzen (Felder siehe `url`-Funktion in `loadWeather`). `?dbg` stellt `window.__Wx` bereit (`strike()`, `state()`).
- Prüfgrößen für die Startseite: 412×880, 412×740 und 360×700, ohne Scrollen, auch mit −12°, „Gefrierender Regen“ und zwei Frosttagen. Media-Queries für niedrige Bildschirme müssen hinter den normalen Regeln stehen.
- `--glass` steht auf `body`, nicht auf `:root`, sonst folgt es der Jahreszeit nicht.
- Animation: Zielraten 30 (ruhig), 60 (Niederschlag, Sturm), 24 (sparsam); Schwellen in `MIN` müssen zu den Zeichenfunktionen passen. Weichzeichner (`backdrop-filter`) höchstens 12 px.
- Zweitmeinung: Codex-CLI (`@openai/codex`, Anmeldung mit `codex login --device-auth`), `codex exec --sandbox read-only`. Installation gilt nur für den jeweiligen Container.
- Neue Hintergrundfotos mit sichtbarem Wetter (Nebel, Schneefall, Regen) in `TAGS` im Scene-Modul eintragen (`<motiv>-<licht>[-<n>]` → `fog|snow|rain`).
- Nutzerwünsche: kurz und präzise antworten, wenig Text und mehr Symbole in der App, nichts Persönliches im öffentlichen Repo.
- Unklar: Wenn Nutzer ein Schneebild ohne Schnee sieht, Ort erfragen und Schwellen in `snowWhy` (3 cm Schneehöhe, 0,5 cm Schneefall/24 h) prüfen.

## Code-Namen

- `CONFIG` oben im App-Script (Version, Datum, Cache-Minuten, Eis-Zeitfenster, Vorlauf)
- localStorage: `wx2.locs`, `wx2.active`, `wx2.cache.<id>`, `wx2.scene`, `wx2.light` (auto oder 0–3), `wx2.pic` (auto oder Fotonummer), `wx2.ftype` (auto oder Jahreszeit), `wx2.tab`, `wx2.wake` (Fallback im Speicher)
- Figur: `FIG` (Motive mit Outfit, Farbe, Pexels-ID), `FTYPES` (Paletten), `figKey`, `ftypeActive`, `renderFig`; Hintergrund: `renderBg`, `fixedLight`, `fixedPick`, `dayPick`, `VAR`/`fileOf` (Scene), `gradeFigure`, `PLACES`, Vorschaubilder `img/t/`
- Seiten: `PAGES`, `updatePages`, `goPage`, `setCur`, `idleHome`; Markup `.pager > .page[data-pg][data-sec] > .pin`, Symbolleiste `#dots`
- Neu: `Wx` (Animation), `applyFx`, `modeAnim`, `DEMO`/`DEMOS`, `renderDash`, `SEAS`, `okAnim`/`okPhoto`/`TAGS`; localStorage `wx2.mode` (anim|photo), `wx2.fxq` (full|eco)
- Module: `Solar`, `Scene` (Foto plus Wetterebene, `light()` wählt die Stimmung), `Figure`; Funktionen: `loadWeather`, `clothing`, `renderHero`, `renderDetails`, `renderHourly`, `renderDaily`, `renderIce`, `renderSun`, `renderPhoto`, `renderSet`, `useGeo`
- Fenster über Hash: `#orte`, `#jahr`; Einstellungen mit Reitern `#einstellungen`, `#figur`, `#hintergrund` (`SETTABS`, `showSetTab`)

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
- Figur: es fehlen eigene Motive für Regenschirm (nutzt Regenjacke) und windige Varianten außer „Frisch“
- Fotos: `city`, `suburb`, `fields`, `river`, `lighthouse` haben nur 1 Foto je Stimmung und sind nicht auf Bodenansicht geprüft (`city-0` ist eine Drohnenaufnahme von Brisbane). Winter ohne Schnee hat nur 2 bis 4 Fotos je Stimmung.
- Ortsnamen: nur `city-0` bekannt. Pexels-Seiten sind von hier gesperrt (Cloudflare); mit einem kostenlosen Pexels-API-Schlüssel ließen sich alle 36 Orte abfragen
- Canva-Kontingent war am 06.12.2026 nach 4 KI-Bildern erschöpft
