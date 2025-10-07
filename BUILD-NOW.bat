@echo off
echo ========================================
echo    ZillowVortex BUILD - FINAL ATTEMPT
echo ========================================

cd /d "D:\Code Bridge\ZillowVortex\zillowVortex"

echo Setting environment variables...
set NODE_OPTIONS=--no-deprecation --max-old-space-size=8192
set NPM_CONFIG_ENGINE_STRICT=false
set NPM_CONFIG_FUND=false
set NPM_CONFIG_AUDIT=false

echo Installing critters module...
npm install critters --save-dev --no-fund --no-audit --silent

echo Starting build process...
echo This will take 2-3 minutes. Please DO NOT interrupt.
echo.

npm run build

echo.
echo Build completed!
echo Checking results...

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
    echo 2. Missing dependencies
    echo 3. CSS optimization problems
    echo.
    echo Try these solutions:
    echo 1. Update Node.js to version 20.x LTS
    echo 2. Use yarn instead: npm install -g yarn ^&^& yarn install ^&^& yarn build
    echo 3. Clear node_modules and reinstall
)

echo.
pause
