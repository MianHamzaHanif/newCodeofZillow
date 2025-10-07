@echo off
echo ========================================
echo    DEFINITIVE BUILD FIX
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

echo [4/6] Using compatible npm version...
echo This will use npm@10.9.0 which is compatible with Node.js v21.6.1
echo Building with compatible npm version...

npx npm@10.9.0 run build

echo [5/6] Checking build result...
if exist ".next\static" (
    echo ✓ BUILD SUCCESSFUL!
    echo ✓ Static files generated
    echo ✓ Build completed successfully
    
    echo.
    echo Build artifacts:
    dir ".next" /b
    
    echo.
    echo ========================================
    echo    🎉 BUILD COMPLETED SUCCESSFULLY! 🎉
    echo ========================================
    echo.
    echo Your ZillowVortex application is ready!
    echo.
    echo Next steps:
    echo 1. Start production server: npm run start
    echo 2. Export static files: npm run export
    echo 3. Deploy to hosting platform
    echo.
    
) else (
    echo ✗ Build failed - trying alternative approach...
    echo.
    echo Trying with yarn...
    npm install -g yarn --no-fund --no-audit
    yarn install --silent
    yarn build
    
    if exist ".next\static" (
        echo ✓ BUILD SUCCESSFUL with Yarn!
        echo ✓ Static files generated
    ) else (
        echo ✗ All build methods failed
        echo.
        echo Final troubleshooting:
        echo 1. Check Node.js version: node --version
        echo 2. Try updating Node.js to version 20.x LTS
        echo 3. Clear node_modules: rmdir /s /q node_modules
        echo 4. Reinstall: npm install
        echo.
        pause
        exit /b 1
    )
)

echo.
echo Build process completed!
pause
