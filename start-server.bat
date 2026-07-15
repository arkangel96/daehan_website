@echo off
cd /d "%~dp0"
echo Starting website server...
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0start-server.ps1"
if errorlevel 1 (
  echo.
  echo Server failed to start.
  pause
)
