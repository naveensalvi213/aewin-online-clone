@echo off
cd /d "%~dp0"
echo Serving exact aewin.online clone on http://127.0.0.1:4173 ...
start "" http://127.0.0.1:4173
python -m http.server 4173 --bind 127.0.0.1
