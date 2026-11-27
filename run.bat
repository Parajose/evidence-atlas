@echo off
setlocal
echo ========================================================
echo   Launching EvidenceAtlas Academic Research Platform
echo ========================================================

cd /d "%~dp0"

where node >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo Starting EvidenceAtlas via Node.js server...
    node src/server/server.js
    goto :end
)

where python >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo Starting EvidenceAtlas via Python server...
    python src/server/server.py
    goto :end
)

echo Starting EvidenceAtlas via Windows PowerShell server...
powershell -ExecutionPolicy Bypass -File "%~dp0src\server\serve.ps1"

:end
pause
