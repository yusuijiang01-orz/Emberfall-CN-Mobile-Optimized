@echo off
cd /d "%~dp0"
echo Starting Emberfall at http://127.0.0.1:8080/
start "Emberfall" http://127.0.0.1:8080/
py -m http.server 8080
if errorlevel 1 python -m http.server 8080
