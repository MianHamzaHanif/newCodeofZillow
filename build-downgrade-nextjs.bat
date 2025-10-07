@echo off
echo ========================================
echo    ZillowVortex BUILD - DOWNGRADE NEXTJS
echo ========================================

cd /d "D:\Code Bridge\ZillowVortex\zillowVortex"

echo [1/6] Cleaning build directory...
if exist ".next" rmdir /s /q ".next" 2>nul

echo [2/6] Setting environment variables...
set NODE_OPTIONS=--no-deprecation --max-old-space-size=8192
set NPM_CONFIG_ENGINE_STRICT=false

echo [3/6] Downgrading Next.js to avoid CSS optimization issues...
echo Installing Next.js 14.x which doesn't have the critters issue...
npm install next@14 --save --no-fund --no-audit

echo [4/6] Installing critters module...
npm install critters --save-dev --no-fund --no-audit --silent

echo [5/6] Building with Next.js 14.x...
echo This version doesn't have the CSS optimization issues.
echo Please wait 2-3 minutes...

npm run build

echo [6/6] Checking build result...
if exist ".next\static" (
    echo.
    echo ✓ BUILD SUCCESSFUL!
    echo ✓ Static files generated with Next.js 14.x
    echo ✓ Your ZillowVortex application is ready!
    echo.
    echo Build artifacts:
    dir ".next" /b
    echo.
    echo To start the server: npm run start
    echo To export static files: npm run export
    echo.
    echo Note: You're now using Next.js 14.x to avoid CSS optimization issues
) else (
    echo.
    echo ✗ Build failed even with Next.js 14.x
    echo.
    echo Final troubleshooting:
    echo 1. Check Node.js version: node --version
    echo 2. Try updating Node.js to version 20.x LTS
    echo 3. Clear node_modules: rmdir /s /q node_modules
    echo 4. Reinstall: npm install
    echo 5. Try with yarn: npm install -g yarn ^&^& yarn install ^&^& yarn build
)

echo.
pause
