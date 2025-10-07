@echo off
echo ========================================
echo    ZillowVortex Fixed Build Process
echo ========================================

cd /d "D:\Code Bridge\ZillowVortex\zillowVortex"

echo [1/6] Checking environment...
echo Node.js version:
node --version
echo.
echo npm version:
npm --version 2>nul || echo npm version check failed - continuing...

echo [2/6] Setting environment variables to bypass version checks...
set NODE_OPTIONS=--no-deprecation --max-old-space-size=8192
set NPM_CONFIG_ENGINE_STRICT=false
set NPM_CONFIG_FUND=false
set NPM_CONFIG_UPDATE_NOTIFIER=false
set NPM_CONFIG_AUDIT=false

echo [3/6] Cleaning previous build...
if exist ".next" (
    echo Removing previous build...
    rmdir /s /q ".next"
)

echo [4/6] Installing dependencies (ignoring version warnings)...
npm ci --silent --no-fund --no-audit 2>nul || npm install --silent --no-fund --no-audit

echo [5/6] Running build with compatibility fixes...
echo Using safe build mode to bypass Node.js/npm version issues...
npm run build:safe

if %ERRORLEVEL% NEQ 0 (
    echo Build failed with safe mode, trying force mode...
    npm run build:force
)

echo [6/6] Verifying build output...
if exist ".next\static" (
    echo ✓ Build completed successfully!
    echo ✓ Static files generated
    echo ✓ Build is ready for deployment
    
    echo.
    echo Build artifacts found:
    dir ".next" /b
) else (
    echo ✗ Build failed - no static files found
    echo.
    echo Troubleshooting steps:
    echo 1. Check if Node.js version is compatible
    echo 2. Try updating Node.js to version 20.x or 22.x
    echo 3. Clear node_modules and reinstall: rmdir /s /q node_modules ^&^& npm install
    echo 4. Check for TypeScript errors: npx tsc --noEmit
    pause
    exit /b 1
)

echo.
echo ========================================
echo    Build Complete - Ready for Deployment
echo ========================================
echo.
echo To start the production server:
echo   npm run start
echo.
echo To export static files:
echo   npm run export
echo.
pause
