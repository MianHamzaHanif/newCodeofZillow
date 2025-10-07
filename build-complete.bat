@echo off
echo ========================================
echo    ZillowVortex Build Process
echo ========================================

cd /d "D:\Code Bridge\ZillowVortex\zillowVortex"

echo [1/6] Checking environment...
node --version
npm --version

echo [2/6] Cleaning previous build...
if exist ".next" rmdir /s /q ".next"
if exist "out" rmdir /s /q "out"

echo [3/6] Installing dependencies...
npm ci --silent

echo [4/6] Running lint check...
npm run lint
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Lint check failed!
    pause
    exit /b 1
)

echo [5/6] Starting build process...
echo Setting NODE_OPTIONS for better memory management...
set NODE_OPTIONS=--no-deprecation --max-old-space-size=8192

echo Running Next.js build...
npm run build

echo [6/6] Verifying build output...
if exist ".next\static" (
    echo ✓ Build completed successfully!
    echo ✓ Static files generated
    echo ✓ Build is ready for deployment
) else (
    echo ✗ Build failed - no static files found
    echo Checking for error logs...
    if exist ".next\diagnostics" (
        echo Diagnostics folder found - checking for errors...
        dir ".next\diagnostics"
    )
    pause
    exit /b 1
)

echo.
echo ========================================
echo    Build Summary
echo ========================================
echo ✓ Dependencies: OK
echo ✓ Linting: OK  
echo ✓ Build: OK
echo ✓ Static files: OK
echo.
echo Build completed successfully!
echo You can now run: npm run start
echo.
pause
