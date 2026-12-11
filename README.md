<h3>Starten und Beenden des Projekt</h3>
<h4>mit Datei</h4>
<p>Für das Starten der Websetie/Server kann die Datei "start-server.ps1" ausgeführt werden.<br>
Dabei werden folgende Schritte ausgeführt:</p>
<ol>
    <li>ein Conda-Umgebung installiert mit allen nötigen Paketen für den Backendserver</li>
    <ul>
        <li>falls schon ein Environment mit den Paketen und dem gleichen Namen existiert wird das übersprungen</li>
        <li>wenn die nötigen Pakete (siehe ./backend/environment.yml) schon in einem anderen Environment installiert sind kann auf Zeile 5 die Variable "$EnvName" auf diesen Environment geändert werden</li>
        <li>die Versionen werden ebenfalls überprüft und gegebenenfalls aktualisiert</li>
    </ul>
    <li>starten des Backenserver</li>
    <li>installiert alle nötigen Abhängigkeiten für den Frontendserver</li>
    <ul>
        <li>die NodeModules und packages.json werden überprüft und gegebenenfalls installiert/aktualisiert</li>
    </ul>
    <li>startet das Frontend</li>
</ol>
<p>Dabei werden zwei neue Terminals geöffnet in welchen der Backenserver und das Frontend läuft.<br>
Sobald beides läuft kann über "http.localhost:5173" (falls der Port 5173 schon belegt ist, wird der neue Port im Frontend ausgegeben) die Webseite aufgerufen werden.</p>
<p>Für das saubere Beenden müssen die Prozesse des Backendserver und des Frontendgestoppt werden. Dies macht man in den Terminals, jeweils mit der Tastenkombination "ctrl + c".</p>

<h4>manuell</h4>
<p>Falls die Server manuell gestrartet werden wollen sind fogende Schritte auszuführen:</p>
<ol>
    <li>starten des Backenserver mittels "python -m uvicorn main:app --reload"</li>
    <ul>
        <li>achte darauf, dass dein working directory im Backendordner ist</li>
    </ul>
    <li>beim Erstmaligen starten des Frontend muss der Befehl "npm i" ausgefürht werden</li>
    <ul>
        <li>achte darauf, dass dein working directory im Frontendordner ist</li>
    </ul>
    <li>starten des Frontend mittels "npm run dev"</li>
    <ul>
        <li>achte darauf, dass dein working directory im Frontendordner ist</li>
    </ul>
</ol>
<p>Sobald beides läuft kann über "http.localhost:5173" (falls der Port 5173 schon belegt ist, wird der neue Port im Frontend ausgegeben) die Webseite aufgerufen werden.</p>
<p>Für das saubere Beenden müssen die Prozesse des Backendserver und des Frontendgestoppt werden. Dies macht man in den Terminals, jeweils mit der Tastenkombination "ctrl + c".</p>