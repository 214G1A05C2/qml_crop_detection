@echo off
echo ========================================================
echo Starting Hybrid QML Crop Disease Backend (FastAPI)
echo ========================================================
cd /d "%~dp0"
call .venv\Scripts\activate.bat
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
pause
