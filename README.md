# Passanten-Analyse Zürich (WID-Projekt)

Interaktive Web-Applikation zur Visualisierung und Exploration von Passantenfrequenzen an ausgewählten Messstellen in Zürich (Bahnhofstrasse Nord/Mitte/Süd und Lintheschergasse).

Entwickelt con Anja Boog und Laurin Steinmann im Rahmen des Moduls *Webprogrammierung und interaktive Datenvisualisierung*.

---

## Projektstruktur

```text
WID-Projekt/
├── backend/                  # FastAPI-Backend
│   ├── data/                 # Datensätze & Dokumentation
│   ├── environment.yml       # Conda-Umgebungsdefinition
│   └── main.py               # REST-API Endpunkte & Aggregationen
├── frontend/                 # React Frontend (Vite)
│   ├── src/                  # React-Komponenten (Filter, Graph, Karten etc.)
│   └── package.json          # Node.js Abhängigkeiten & Skripte
├── start-server.ps1          # Automatisches PowerShell-Startskript
└── README.md                 # Projektdokumentation
```

---

## Fokusfrage
**An welcher Messstelle sind im gesamten Monat Juni 2025 anteilsmässig am meisten Kinder unterwegs?**
Beantwortet wird sie mit einem Balkendiagramm (Anteil Kinder pro Messstelle, im Verhältnis zu allen Passanten) und einer Karte, auf der die Messstelle mit dem höchsten Anteil hervorgehoben ist.

## Features & Funktionen

1. **Beantwortung der Forschungsfrage:**
   - Visualisierung und Analyse der Anzahl Kinder an den verschiedenen Messstellen.
2. **Interaktive Datenerkundung:**
   - **Standortauswahl:** Bahnhofstrasse Nord, Mitte, Süd und Lintheschergasse. Möglich in der Filterbox mittels Checkbox und in der Karte (Mehrfachauswahl möglich)
   - **Zeitraumfilter:** Flexibel wählbares Start- und Enddatum.
   - **Zeitliche Gruppierung:** Aggregation nach Stunde, Tag, Woche oder Monat.
   - **Zielgruppen & Richtung:** Unterscheidung nach Erwachsenen/Kindern und Laufrichtung (*left to right*, *right to left*).
   - **Wetterbezug:** Schieberegler zur Filterung nach Temperaturintervallen.
   - **Filter zurücksetzten:** Auf Ausgangszustand zurückkommen
3. **Kartenintegration:**
   - Interaktive Kartendarstellung der Messstellen via Leaflet. Und Klick-Auswahl synchronisiert mit den Messstellen.

---

# Starten und Beenden des Projekts

## Mit Datei (Automatisch) - nur unter Windows mit PowerShell

Für das Starten der Website und des Servers kann die Datei `start-server.ps1` ausgeführt werden. Dabei werden folgende Schritte ausgeführt:

1. Eine Conda-Umgebung wird mit allen nötigen Paketen für den Backend-Server eingerichtet:
   - Falls bereits ein Environment mit den Paketen und dem gleichen Namen existiert, wird dies übersprungen.
   - Wenn die nötigen Pakete (siehe `./backend/environment.yml`) bereits in einem anderen Environment installiert sind, kann in Zeile 5 die Variable `$EnvName` entsprechend angepasst werden.
   - Die Versionen werden ebenfalls überprüft und gegebenenfalls aktualisiert.
2. Der Backend-Server wird gestartet.
3. Alle nötigen Abhängigkeiten für das Frontend werden installiert:
   - Die `node_modules` und `package.json` werden überprüft und gegebenenfalls installiert/aktualisiert.
4. Das Frontend wird gestartet.

Dabei werden zwei neue Terminals geöffnet, in denen der Backend-Server und das Frontend laufen. Sobald beides läuft, kann über `http://localhost:5173` (falls der Port 5173 bereits belegt ist, wird der neue Port im Frontend ausgegeben) die Webseite aufgerufen werden.

Für das saubere Beenden müssen die Prozesse des Backend-Servers und des Frontends gestoppt werden. Dies geschieht in den jeweiligen Terminals mit der Tastenkombination `Ctrl + C`.

---

## Manuell

Falls die Server manuell gestartet werden sollen, sind folgende Schritte auszuführen:

0. **Conda Umgebung erstellen und aktivieren (nur beim ersten Mal)**

1. **Backend-Server starten:**
   - Wechsle in den Backend-Ordner:
     ```bash
     cd backend
     ```
   - Starte den Server:
     ```bash
     python -m uvicorn main:app --reload
     ```
2. **Frontend-Abhängigkeiten installieren (nur beim ersten Mal):**
   - Wechsle in den Frontend-Ordner:
     ```bash
     cd frontend
     ```
   - Installiere die Abhängigkeiten:
     ```bash
     npm i
     ```
3. **Frontend starten:**
   - Stelle sicher, dass du dich im Frontend-Ordner befindest (`cd frontend`).
   - Starte den Vite-Dev-Server:
     ```bash
     npm run dev
     ```

Sobald beides läuft, kann über `http://localhost:5173` (bzw. den im Terminal ausgegebenen Port) die Webseite aufgerufen werden.

Für das saubere Beenden müssen die Prozesse des Backend-Servers und des Frontends gestoppt werden. Dies geschieht in den jeweiligen Terminals mit der Tastenkombination `Ctrl + C`.

