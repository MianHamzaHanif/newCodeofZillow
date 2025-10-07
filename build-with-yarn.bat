@echo off
echo ========================================
echo    ZillowVortex Build with Yarn
echo ========================================

cd /d "D:\Code Bridge\ZillowVortex\zillowVortex"

echo [1/5] Installing Yarn (if not already installed)...
npm install -g yarn --no-fund --no-audit 2>nul || echo Yarn already installed or installation failed

echo [2/5] Checking Yarn version...
yarn --version

echo [3/5] Installing dependencies with Yarn...
yarn install --silent

echo [4/5] Running build with Yarn...
set NODE_OPTIONS=--no-deprecation --max-old-space-size=8192
yarn build

echo [5/5] Verifying build output...
if exist ".next\static" (
    echo ✓ Build completed successfully with Yarn!
    echo ✓ Static files generated
    echo ✓ Build is ready for deployment
) else (
    echo ✗ Build failed - no static files found
    pause
    exit /b 1
)

echo.
echo ========================================
echo    Yarn Build Complete
echo ========================================
echo.
echo To start the production server:
echo   yarn start
echo.
echo To export static files:
echo   yarn export
echo.
pause
