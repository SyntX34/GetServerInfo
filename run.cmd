@echo off
echo Starting Backend...
start cmd /k "cd /d backend && python app.py"

echo Starting Frontend...
start cmd /k "cd /d frontend && npm run dev"

echo Both backend and frontend started.
pause
