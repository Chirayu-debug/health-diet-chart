@echo off
setlocal
rem Change to this script's folder so paths stay valid even if moved/renamed
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" py -m venv .venv
".venv\Scripts\python.exe" -m pip install --upgrade pip >nul 2>nul
".venv\Scripts\pip.exe" install -r requirements.txt >nul 2>nul
start "Diet Planner Server" ".venv\Scripts\python.exe" app.py
rem give the server a moment to start
timeout /t 5 >nul
start "" "http://localhost:5000/"
exit /b 0
