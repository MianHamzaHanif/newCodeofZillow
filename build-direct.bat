@echo off
echo ========================================
echo    ZillowVortex DIRECT BUILD
echo ========================================

cd /d "D:\Code Bridge\ZillowVortex\zillowVortex"

echo [1/4] Cleaning build directory...
if exist ".next" rmdir /s /q ".next" 2>nul

echo [2/4] Setting environment variables...
set NODE_OPTIONS=--no-deprecation --max-old-space-size=8192
set NPM_CONFIG_ENGINE_STRICT=false

echo [3/4] Installing critters...
npm install critters --save-dev --no-fund --no-audit --silent

echo [4/4] Building application...
echo This will use the fixed configuration to avoid critters issues.
echo Please wait 2-3 minutes for the build to complete...

npm run build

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
    echo.
    echo Try the comprehensive build script:
    echo .\run-build.bat
)

echo.
pause
