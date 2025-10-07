@echo off
echo ========================================
echo    ZillowVortex Production Build
echo ========================================

cd /d "D:\Code Bridge\ZillowVortex\zillowVortex"

echo [INFO] Starting production build process...

echo [1/7] Environment setup...
set NODE_ENV=production
set NODE_OPTIONS=--no-deprecation --max-old-space-size=8192
set NEXT_TELEMETRY_DISABLED=1

echo [2/7] Cleaning workspace...
if exist ".next" (
    echo Removing previous build...
    rmdir /s /q ".next"
)
if exist "out" (
    echo Removing previous export...
    rmdir /s /q "out"
)

echo [3/7] Dependency check...
npm ci --production=false --silent
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo [4/7] Code quality check...
npm run lint
if %ERRORLEVEL% NEQ 0 (
    echo WARNING: Lint issues found, but continuing build...
)

echo [5/7] TypeScript compilation...
npx tsc --noEmit
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: TypeScript compilation failed
    pause
    exit /b 1
)

echo [6/7] Production build...
npm run build
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Build failed
    pause
    exit /b 1
)

echo [7/7] Build verification...
if exist ".next\static" (
    echo ✓ Build completed successfully!
    echo ✓ Static assets generated
    echo ✓ Server files ready
    
    echo.
    echo Build artifacts:
    dir ".next" /b
    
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
) else (
    echo ✗ Build verification failed
    echo No static files found in .next directory
    pause
    exit /b 1
)

echo Build process completed successfully!
pause
