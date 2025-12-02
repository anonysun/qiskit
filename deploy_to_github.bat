@echo off
setlocal

echo [1/5] Checking Git installation...
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Git is NOT installed.
    echo Please install Git first: https://git-scm.com/download/win
    echo After installing, run this script again.
    echo.
    pause
    exit /b 1
)

echo [1.5/5] Configuring Git Identity...
git config --global user.email "anonysun@gmail.com"
git config --global user.name "anonysun"

echo [2/5] Initializing Git repository...
if not exist .git (
    git init
    echo Git initialized.
) else (
    echo Git already initialized.
)

echo [3/5] Adding files...
git add .
git commit -m "Prepare for deployment"

echo [4/5] Configuring Remote...
git branch -M main
git remote remove origin >nul 2>&1
git remote add origin https://github.com/anonysun/qiskit

echo [5/5] Pushing to GitHub...
echo.
echo [NOTE] A browser window or login prompt may appear. Please sign in.
echo.
git push -u origin main

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Push failed.
    echo Please check your internet connection or permissions.
    pause
    exit /b 1
)

echo.
echo [SUCCESS] Code pushed to GitHub!
echo Now you can proceed with Render/Vercel deployment.
pause
