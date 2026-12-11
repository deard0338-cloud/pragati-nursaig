@echo off
chcp 65001 >nul
setlocal EnableExtensions EnableDelayedExpansion

set "REPO_URL=https://github.com/arshadali85579-star/pragati-nursing-school.git"
set "GITHUB_USER=arshadali85579-star"

echo ============================================================
echo   Pragati Nursing School - One-Click GitHub Push
echo   Target: %REPO_URL%
echo ============================================================
echo.

:: Move into the folder where this .bat file is located
pushd "%~dp0"
if errorlevel 1 (
    echo [ERROR] Could not open project directory.
    pause
    exit /b 1
)

:: 1. Verify Git is installed
where git >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Git is not installed or not in PATH.
    echo Download Git from https://git-scm.com/download/win and try again.
    popd
    pause
    exit /b 1
)

:: 2. Initialize Git repository if not already initialized
if not exist ".git" (
    echo [1/6] Initializing new Git repository...
    git init -b main
    if errorlevel 1 (
        git init
        git branch -M main
    )
) else (
    echo [1/6] Existing Git repository detected.
    git branch -M main >nul 2>nul
)

:: Scope Git credentials per repository URL so multiple GitHub accounts do not clash
git config --local credential.https://github.com.useHttpPath true

:: 3. Ensure Git author name & email exist
for /f "delims=" %%A in ('git config user.name 2^>nul') do set "GIT_NAME=%%A"
for /f "delims=" %%A in ('git config user.email 2^>nul') do set "GIT_EMAIL=%%A"

if "%GIT_NAME%"=="" (
    git config user.name "arshadali85579-star"
)
if "%GIT_EMAIL%"=="" (
    git config user.email "arshadali85579-star@users.noreply.github.com"
)

:: 4. Configure remote origin
echo [2/6] Configuring GitHub remote origin...
git remote get-url origin >nul 2>nul
if errorlevel 1 (
    git remote add origin "%REPO_URL%"
) else (
    git remote set-url origin "%REPO_URL%"
)
if errorlevel 1 (
    echo [ERROR] Failed to configure remote origin.
    popd
    pause
    exit /b 1
)

:: 5. Ensure dependencies and verify production build before pushing
where npm >nul 2>nul
if not errorlevel 1 (
    if not exist "node_modules\@emailjs\browser" (
        echo [3/6] Installing dependencies...
        call npm install
        if errorlevel 1 (
            echo [ERROR] npm install failed. Fix package errors before pushing.
            popd
            pause
            exit /b 1
        )
    ) else (
        echo [3/6] Verifying production build ^(npm run build^)...
    )
    call npm run build
    if errorlevel 1 (
        echo [ERROR] Build failed. Fix build errors before pushing.
        popd
        pause
        exit /b 1
    )
)

:: 6. Stage all project files (node_modules, dist, /data, .env ignored via .gitignore)
echo [4/6] Staging project files...
git add -A
if errorlevel 1 (
    echo [ERROR] Failed to stage files with git add.
    popd
    pause
    exit /b 1
)

:: 6. Commit only if there are staged changes
git diff --cached --quiet
if errorlevel 1 (
    echo [5/6] Committing changes...
    for /f "delims=" %%T in ('powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm'"') do set "NOW_TS=%%T"
    git commit -m "Pragati Nursing School website update (!NOW_TS!)"
    if errorlevel 1 (
        echo [ERROR] Git commit failed.
        popd
        pause
        exit /b 1
    )
) else (
    echo [5/6] No new file changes to commit. Checking remote sync...
)

:: 7. If remote 'main' already has commits, pull/rebase cleanly first
echo [6/6] Pushing code to GitHub (main)...
git -c credential.https://github.com.username=%GITHUB_USER% ls-remote --exit-code --heads origin main >nul 2>nul
if not errorlevel 1 (
    echo Remote 'main' branch already exists. Syncing before push...
    git -c credential.https://github.com.username=%GITHUB_USER% pull origin main --rebase --autostash
    if errorlevel 1 (
        echo Rebase hit a conflict or unrelated history; attempting safe merge...
        git rebase --abort >nul 2>nul
        git -c credential.https://github.com.username=%GITHUB_USER% pull origin main --allow-unrelated-histories --no-edit
        if errorlevel 1 (
            echo [ERROR] Could not automatically merge with remote 'main'.
            echo Resolve any conflicts shown above and run this file again.
            popd
            pause
            exit /b 1
        )
    )
)

git -c credential.https://github.com.username=%GITHUB_USER% push -u origin main
if errorlevel 1 (
    echo.
    echo ============================================================
    echo   [PUSH FAILED] Authentication or permission issue.
    echo ============================================================
    echo If you saw "Permission denied to another username":
    echo   1. Open Windows Credential Manager ^> Windows Credentials
    echo   2. Remove the saved "git:https://github.com" entry
    echo   3. Double-click push-to-github.bat again and sign in as
    echo      arshadali85579-star in the browser popup.
    echo ============================================================
    popd
    pause
    exit /b 1
)

echo.
echo ============================================================
echo   SUCCESS - All code files pushed to GitHub without errors.
echo   Repository: https://github.com/arshadali85579-star/pragati-nursing-school
echo ============================================================
echo.
popd
pause
exit /b 0
