@echo off
setlocal
echo ========================================================
echo   Compiling EvidenceAtlas Standalone Server (.NET)
echo ========================================================

cd /d "%~dp0"
if not exist "bin" mkdir bin

set CSC="C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe"

if exist %CSC% (
    echo Compiling with %CSC%...
    %CSC% /nologo /target:exe /out:bin\EvidenceAtlas.exe /reference:System.Web.Extensions.dll /reference:System.Core.dll src\server\Server.cs
    if %ERRORLEVEL% equ 0 (
        echo Compilation Succeeded! Output: bin\EvidenceAtlas.exe
    ) else (
        echo Compilation failed with code %ERRORLEVEL%.
    )
) else (
    echo Note: .NET CSC not found at default location.
)
