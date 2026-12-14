@echo off
title SVT 2BAC - Tableau blanc
cd /d "%~dp0"
echo.
echo   SVT 2BAC - demarrage du serveur...
echo   Ouvre ensuite http://127.0.0.1:5000 dans ton navigateur.
echo.
python app.py
pause
