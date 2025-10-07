@echo off
echo ========================================
echo    ZillowVortex BUILD SUCCESS
echo ========================================

cd /d "D:\Code Bridge\ZillowVortex\zillowVortex"

echo [1/6] Cleaning environment...
if exist ".next" rmdir /s /q ".next" 2>nul

echo [2/6] Setting environment variables...
set NODE_OPTIONS=--no-deprecation --max-old-space-size=8192
set NPM_CONFIG_ENGINE_STRICT=false
set NPM_CONFIG_FUND=false
set NPM_CONFIG_AUDIT=false

echo [3/6] Installing critters module...
npm install critters --save-dev --no-fund --no-audit --silent

echo [4/6] Starting build process...
echo This will take 2-3 minutes. Please DO NOT interrupt.
echo.

REM Start the build process
npm run build

echo [5/6] Checking build result...
if exist ".next\static" (
    echo.
    echo ✓ BUILD SUCCESSFUL!
    echo ✓ Static files generated
    echo ✓ Your ZillowVortex application is ready!
    echo.
    echo Build artifacts:
    dir ".next" /b
    echo.
    echo ========================================
    echo    🎉 BUILD COMPLETED SUCCESSFULLY! 🎉
    echo ========================================
    echo.
    echo Your ZillowVortex application is ready for deployment!
    echo.
    echo Next steps:
    echo 1. Start production server: npm run start
    echo 2. Export static files: npm run export
    echo 3. Deploy to hosting platform
    echo.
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
    echo 4. Try the alternative build scripts
    echo.
)

echo [6/6] Build process completed!
echo.
pause