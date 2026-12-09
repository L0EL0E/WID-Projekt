$ErrorActionPreference = "Stop"
$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Path

# Falls schon ein Environment mit den richtigen Paketen existiert muss $EnvName umbenannt werden
$EnvName = "WID-Projekt"
$EnvYml  = "$RootDir\backend\environment.yml"

$exists = conda env list | Select-String -Pattern "^\s*$EnvName\s"

# Prüft ob das Environment schon existiert und akutalisiert es gegebenenfalls
if (-not $exists) {
    Write-Host "Erstelle Conda-Environment '$EnvName' aus $EnvYml..."
    conda env create -f $EnvYml
}

# Startet den Backend-Server
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "cd '$RootDir\backend'; conda activate WID-Projekt; python -m uvicorn main:app --reload"
)

$FrontendDir = "$RootDir\frontend"
$NodeModules = "$FrontendDir\node_modules"
$LockFile    = "$FrontendDir\package-lock.json"
$StampFile   = "$NodeModules\.package-lock.hash"

$needsInstall = $false

# Prüft und Aktuallisiert die Anhängigkeiten für das Frontend
if (-not (Test-Path -Path $NodeModules -PathType Container)) {
    $needsInstall = $true
    Write-Host "node_modules fehlt - führe npm install aus..."
} elseif (Test-Path -Path $LockFile -PathType Leaf) {
    $currentHash = (Get-FileHash -Path $LockFile -Algorithm SHA256).Hash
    $savedHash   = if (Test-Path -Path $StampFile) { (Get-Content -Path $StampFile -Raw).Trim() } else { "" }

    if ($currentHash -ne $savedHash) {
        $needsInstall = $true
        Write-Host "package-lock.json geändert - aktualisiere Abhängigkeiten..."
    }
}

if ($needsInstall) {
    Push-Location $FrontendDir
    try {
        npm install
        if (Test-Path -Path $LockFile -PathType Leaf) {
            (Get-FileHash -Path $LockFile -Algorithm SHA256).Hash | Set-Content -Path $StampFile -NoNewline
        }
    } finally {
        Pop-Location
    }
} else {
    Write-Host "Frontend-Abhängigkeiten sind bereits aktuell."
}

# Startet das Frontend
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "cd '$RootDir\frontend'; npm run dev"
)