@echo off
:: Wildlife Conservation Slider - Quick Start Script
:: Author: Mosabbir Sadik
:: This script helps you start the project properly

echo.
echo ========================================
echo   Wildlife Conservation Slider
echo   Author: Mosabbir Sadik
echo ========================================
echo.

:: Check for Node.js first (more common on Windows)
where node >nul 2>&1
if %errorlevel% == 0 (
    echo [+] Node.js detected
    echo [+] Starting local server...
    echo.
    echo ========================================
    echo   Server Starting on port 3000...
    echo   Open: http://localhost:3000
    echo ========================================
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    
    :: Start http-server or serve
    cmd /c "npx -y serve . -l 3000"
    goto :end
)

:: Check for Python
where python >nul 2>&1
if %errorlevel% == 0 (
    echo [+] Python detected
    echo [+] Starting local server...
    echo.
    echo ========================================
    echo   Server Starting on port 8000...
    echo   Open: http://localhost:8000
    echo ========================================
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    
    python -m http.server 8000
    goto :end
)

:: Neither found
echo [-] Neither Node.js nor Python found
echo.
echo EASIEST OPTION: Use VS Code Live Server
echo ----------------------------------------
echo 1. Open index.html in VS Code
echo 2. Right-click on the file
echo 3. Select "Open with Live Server"
echo.
echo OR install Node.js from:
echo    https://nodejs.org/
echo.
echo Then run this script again.
echo.
pause

:end
