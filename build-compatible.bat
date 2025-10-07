@echo off
echo ========================================
echo    ZillowVortex Compatible Build
echo ========================================

cd /d "D:\Code Bridge\ZillowVortex\zillowVortex"

echo [1/4] Cleaning previous build...
if exist ".next" rmdir /s /q ".next" 2>nul

echo [2/4] Setting environment variables...
set NODE_OPTIONS=--no-deprecation --max-old-space-size=8192

echo [3/4] Installing dependencies with compatible npm...
npx npm@10.9.0 install --no-fund --no-audit --silent

echo [4/4] Building with compatible npm version...
echo This will use npm@10.9.0 which is compatible with Node.js v21.6.1
echo Building... (this may take 2-3 minutes)

npx npm@10.9.0 run build

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✓ BUILD SUCCESSFUL!
    echo ✓ Your ZillowVortex application is ready!
    echo.
    if exist ".next\static" (
        echo Build artifacts:
        dir ".next" /b
    )
    echo.
    echo To start the server: npm run start
    echo To export static files: npm run export
) else (
    echo.
    echo ✗ Build failed
    echo Try the alternative build script: .\build-success.bat
)

echo.
pause
