@echo off
chcp 65001 >nul
setlocal EnableExtensions EnableDelayedExpansion

set "REPO_URL=https://github.com/deard0338-cloud/pragati-nursaig.git"
set "REMOTE_NAME=deard"
set "GITHUB_USER=deard0338-cloud"

echo ============================================================
echo   Pragati Nursing School - Push to Second GitHub Account
echo   Target: %REPO_URL%
echo ============================================================
echo.

pushd "%~dp0"
if errorlevel 1 (
    echo [ERROR] Could not open project directory.
    pause
    exit /b 1
)

where git >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Git is not installed or not in PATH.
    echo Download Git from https://git-scm.com/download/win and try again.
    popd
    pause
    exit /b 1
)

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

:: Scope Git credentials per repository URL so two GitHub accounts do not clash
git config --local credential.https://github.com.useHttpPath true

for /f "delims=" %%A in ('git config user.name 2^>nul') do set "GIT_NAME=%%A"
for /f "delims=" %%A in ('git config user.email 2^>nul') do set "GIT_EMAIL=%%A"
if "%GIT_NAME%"=="" git config user.name "deard0338-cloud"
if "%GIT_EMAIL%"=="" git config user.email "deard0338-cloud@users.noreply.github.com"

echo [2/6] Configuring GitHub remote (%REMOTE_NAME%)...
git remote get-url %REMOTE_NAME% >nul 2>nul
if errorlevel 1 (
    git remote add %REMOTE_NAME% "%REPO_URL%"
) else (
    git remote set-url %REMOTE_NAME% "%REPO_URL%"
)
if errorlevel 1 (
    echo [ERROR] Failed to configure remote %REMOTE_NAME%.
    popd
    pause
    exit /b 1
)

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

echo [4/6] Staging project files...
git add -A
if errorlevel 1 (
    echo [ERROR] Failed to stage files with git add.
    popd
    pause
    exit /b 1
)

git diff --cached --quiet
if errorlevel 1 (
    echo [5/6] Committing changes...
    for /f "delims=" %%T in ('powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm'"') do set "NOW_TS=%%T"
    git commit -m "Pragati Nursing School website (!NOW_TS!)"
    if errorlevel 1 (
        echo [ERROR] Git commit failed.
        popd
        pause
        exit /b 1
    )
) else (
    echo [5/6] No new file changes to commit. Syncing existing commits...
)

echo [6/6] Pushing code to GitHub (%REPO_URL%)...
git -c credential.https://github.com.username=%GITHUB_USER% ls-remote --exit-code --heads %REMOTE_NAME% main >nul 2>nul
if not errorlevel 1 (
    echo Remote 'main' branch already exists. Syncing before push...
    git -c credential.https://github.com.username=%GITHUB_USER% pull %REMOTE_NAME% main --rebase --autostash
    if errorlevel 1 (
        echo Rebase hit a conflict or unrelated history; attempting safe merge...
        git rebase --abort >nul 2>nul
        git -c credential.https://github.com.username=%GITHUB_USER% pull %REMOTE_NAME% main --allow-unrelated-histories --no-edit
        if errorlevel 1 (
            echo [ERROR] Could not automatically merge with remote 'main'.
            popd
            pause
            exit /b 1
        )
    )
)

git -c credential.https://github.com.username=%GITHUB_USER% push -u %REMOTE_NAME% main
if errorlevel 1 (
    echo.
    echo ============================================================
    echo   [AUTH NEEDED] Could not push with current GitHub login.
    echo   If Windows is signed into another GitHub account, we can
    echo   clear the old token and open GitHub login for %GITHUB_USER%.
    echo ============================================================
    choice /C YN /M "Clear saved GitHub token and retry login now"
    if errorlevel 2 (
        popd
        pause
        exit /b 1
    )
    cmdkey /delete:git:https://github.com/deard0338-cloud/pragati-nursaig.git >nul 2>nul
    echo Retrying push - please sign in as %GITHUB_USER% in the popup...
    git -c credential.https://github.com.username=%GITHUB_USER% push -u %REMOTE_NAME% main
    if errorlevel 1 (
        echo [ERROR] Push still failed. Confirm the repo exists at:
        echo         %REPO_URL%
        echo         and you are signed in as deard0338-cloud.
        popd
        pause
        exit /b 1
    )
)

echo.
echo ============================================================
echo   SUCCESS - All code files pushed to GitHub without errors.
echo   Repository: https://github.com/deard0338-cloud/pragati-nursaig
echo ============================================================
echo.
popd
pause
exit /b 0
