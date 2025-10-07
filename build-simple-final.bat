@echo off
echo ========================================
echo    ZillowVortex SIMPLE BUILD
echo ========================================

cd /d "D:\Code Bridge\ZillowVortex\zillowVortex"

echo [1/4] Cleaning build directory...
if exist ".next" rmdir /s /q ".next" 2>nul

echo [2/4] Setting environment variables...
set NODE_OPTIONS=--no-deprecation --max-old-space-size=8192
set NPM_CONFIG_ENGINE_STRICT=false

echo [3/4] Installing critters module...
npm install critters --save-dev --no-fund --no-audit --silent

echo [4/4] Building application...
echo This will take 2-3 minutes. Please wait...

start /wait npm run build

echo.
echo Checking build result...
if exist ".next\static" (
    echo.
    echo ✓ BUILD SUCCESSFUL!
    echo ✓ Static files generated
    echo ✓ Your ZillowVortex application is ready!
    echo.
    echo Build artifacts:
    dir ".next" /b
    echo.
    echo To start the server: npm run start
    echo To export static files: npm run export
) else (
    echo.
    echo ✗ Build failed - no static files found
    echo.
    echo The build may have failed due to:
    echo 1. Node.js version compatibility issues
    echo 2. CSS optimization problems
    echo 3. Missing dependencies
    echo.
    echo Try these solutions:
    echo 1. Update Node.js to version 20.x LTS
    echo 2. Use yarn: npm install -g yarn ^&^& yarn install ^&^& yarn build
    echo 3. Clear node_modules and reinstall
)

echo.
pause
