@echo off
chcp 65001 >nul
setlocal EnableExtensions

echo ============================================================
echo   Pragati Nursing School - Local Server Starter
echo   URL: http://localhost:3001
echo ============================================================
echo.

pushd "%~dp0"
if errorlevel 1 (
    echo [ERROR] Could not open project directory.
    pause
    exit /b 1
)

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH.
    popd
    pause
    exit /b 1
)

if not exist ".env" (
    if exist ".env.example" copy ".env.example" ".env" >nul
)

if not exist "node_modules\@emailjs\browser" (
    echo [1/3] Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed.
        popd
        pause
        exit /b 1
    )
)

echo [2/3] Building latest production bundle...
call npm run build
if errorlevel 1 (
    echo [ERROR] Build failed.
    popd
    pause
    exit /b 1
)

echo [3/3] Starting local server on http://localhost:3001 ...
echo       Keep this window open while viewing the website.
echo       Press Ctrl+C to stop the server.
echo.

start "" "http://localhost:3001"
set "NODE_ENV=production"
node server/index.mjs

popd
pause
exit /b 0
