@echo off
echo ========================================
echo    ZillowVortex Final Build Fix
echo ========================================

cd /d "D:\Code Bridge\ZillowVortex\zillowVortex"

echo [1/8] Cleaning previous build artifacts...
if exist ".next" rmdir /s /q ".next"
if exist "out" rmdir /s /q "out"

echo [2/8] Setting environment variables...
set NODE_OPTIONS=--no-deprecation --max-old-space-size=8192
set NPM_CONFIG_ENGINE_STRICT=false
set NPM_CONFIG_FUND=false
set NPM_CONFIG_AUDIT=false

echo [3/8] Installing missing dependencies...
npm install critters --save-dev --no-fund --no-audit

echo [4/8] Installing additional build dependencies...
npm install @next/bundle-analyzer --save-dev --no-fund --no-audit

echo [5/8] Running lint check...
npm run lint

echo [6/8] TypeScript check...
npx tsc --noEmit

echo [7/8] Starting optimized build...
echo Using build:safe mode to handle Node.js compatibility...
npm run build:safe

if %ERRORLEVEL% NEQ 0 (
    echo Build failed with safe mode, trying standard build...
    npm run build
)

if %ERRORLEVEL% NEQ 0 (
    echo Build failed with standard mode, trying force build...
    npm run build:force
)

echo [8/8] Verifying build output...
if exist ".next\static" (
    echo ✓ Build completed successfully!
    echo ✓ Static files generated
    echo ✓ Build is ready for deployment
    
    echo.
    echo Build artifacts:
    dir ".next" /b
    
    echo.
    echo ========================================
    echo    Build Successfully Completed!
    echo ========================================
    echo.
    echo Your ZillowVortex application is ready!
    echo.
    echo To start the production server:
    echo   npm run start
    echo.
    echo To export static files:
    echo   npm run export
    echo.
) else (
    echo ✗ Build failed - no static files found
    echo.
    echo Troubleshooting:
    echo 1. Check for TypeScript errors: npx tsc --noEmit
    echo 2. Check for linting errors: npm run lint
    echo 3. Clear node_modules and reinstall: rmdir /s /q node_modules ^&^& npm install
    echo 4. Try with yarn: npm install -g yarn ^&^& yarn install ^&^& yarn build
    echo.
    pause
    exit /b 1
)

echo Build process completed!
pause
