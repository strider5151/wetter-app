# Verlauf aus dem alten Claude-Chat (nur zur Kenntnis, nichts davon umgesetzt)

Stand: Übergabe 04.12.2026

1. **App ins Artifact gehoben:** Datei zuerst nicht gefunden (Gerätezugriff nicht verbunden), dann in Google Drive im neuen Ordner „Wetter App“ als `wetter-1.html` gefunden und als Artifact veröffentlicht (nur für Besitzer sichtbar).
2. **Live-Daten fehlen:** Im Artifact „Keine Verbindung“, weil externe Abfragen (Open-Meteo) gesperrt sind. Liegt nicht am Netz, keine Einstellung dafür.
3. **Vorgeschlagene Varianten (nicht entschieden):**
   - Auf dem Handy die Original-Datei in Chrome öffnen (Live-Daten gehen dort)
   - Artifact nur als Sonnen-/Mond-Teil nutzen
   - Artifact mit manueller Eingabe von Temperatur, Wind, Regen (Kleidungsempfehlung läuft mit diesen Werten)
4. **Allgemeine Frage „Was geht mit Artifacts?“:** Je 20 Beispiele beantwortet. Kurzfassung:
   - Gut: Rechner, Konfiguratoren, Checklisten, Planer, Quiz, Karteikarten, Dashboards mit eingebetteten Daten, Präsentationen, Prototypen, Spiele, Vorlagen; mit `db`-Capability auch gespeicherte/gemeinsame Daten.
   - Nicht: Live-Daten aus dem Internet, Nachrichten/Mails senden, feste Erinnerungen, Hintergrundaufgaben, fremde iframes, echte Formular-Übermittlung, Pop-ups, Drucken; Downloads/Kamera/Standort nur mit passender Capability; localStorage nicht dauerhaft verlässlich.
5. **Frage „Geht auch ein privates GitHub-Projekt?“:**
   - Privates Repo ohne Seite: Code privat, App nur als heruntergeladene Datei.
   - GitHub Pages: bei GitHub Free nur mit öffentlichem Repo; mit GitHub Pro auch aus privatem Repo, die Seite selbst ist aber für jeden mit Link sichtbar (noch zu prüfen).
   - Cloudflare Pages mit Cloudflare Access: Seite nur mit Anmeldung erreichbar.
   - Vorteil echter Webseite: Live-Wetterdaten funktionieren.
   - Offen geblieben: welche Variante eingerichtet wird.
