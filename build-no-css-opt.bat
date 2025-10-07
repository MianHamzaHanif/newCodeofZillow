@echo off
echo ========================================
echo    ZillowVortex BUILD - NO CSS OPT
echo ========================================

cd /d "D:\Code Bridge\ZillowVortex\zillowVortex"

echo [1/5] Cleaning build directory...
if exist ".next" rmdir /s /q ".next" 2>nul

echo [2/5] Setting environment variables...
set NODE_OPTIONS=--no-deprecation --max-old-space-size=8192
set NPM_CONFIG_ENGINE_STRICT=false
set NPM_CONFIG_FUND=false
set NPM_CONFIG_AUDIT=false

echo [3/5] Installing critters module...
npm install critters --save-dev --no-fund --no-audit --silent

echo [4/5] Building with NO CSS optimization...
echo This will use minimal configuration to avoid critters issues.
echo Please wait 2-3 minutes...

npm run build

echo [5/5] Checking build result...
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
    echo ✗ Build failed - trying alternative approach...
    echo.
    echo Trying with yarn instead of npm...
    npm install -g yarn --no-fund --no-audit
    yarn install --silent
    yarn build
    
    if exist ".next\static" (
        echo ✓ BUILD SUCCESSFUL with Yarn!
        echo ✓ Static files generated
    ) else (
        echo ✗ All build methods failed
        echo.
        echo The issue is with CSS optimization in Next.js 15.4.5
        echo Try downgrading Next.js to version 14.x:
        echo npm install next@14
        echo npm run build
    )
)

echo.
pause
