@echo off
echo Starting Project Management System...
echo.

echo Starting Backend Server on port 5000...
cd "c:\Task Management Application\backend"
start "Backend Server" cmd /k "node simple-server.js"

echo Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo Starting Frontend Server on port 3000...
cd "c:\Task Management Application\frontend\public"
start "Frontend Server" cmd /k "python -m http.server 3000"

echo.
echo Servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Opening browser...
start http://localhost:3000

pause
