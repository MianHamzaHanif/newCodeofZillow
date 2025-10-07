@echo off
echo ========================================
echo    Node.js Version Fix
echo ========================================

echo Current Node.js version:
node --version

echo.
echo Current npm version:
npm --version

echo.
echo ========================================
echo    Solutions for Node.js v21.6.1
echo ========================================
echo.
echo Option 1: Use npx with compatible npm version
echo   npx npm@10.9.0 install
echo.
echo Option 2: Use yarn instead of npm
echo   npm install -g yarn
echo   yarn install
echo   yarn build
echo.
echo Option 3: Update Node.js to compatible version
echo   Download Node.js 20.x LTS from: https://nodejs.org/
echo.
echo Option 4: Use the fixed build script
echo   .\build-fixed.bat
echo.

echo ========================================
echo    Quick Fix - Using Compatible npm
echo ========================================
echo.
echo Installing dependencies with compatible npm version...
npx npm@10.9.0 install --no-fund --no-audit

echo.
echo Running build with compatible npm...
npx npm@10.9.0 run build

echo.
echo Build process completed!
pause
