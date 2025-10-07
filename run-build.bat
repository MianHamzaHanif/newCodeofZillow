@echo off
echo ========================================
echo    ZillowVortex BUILD RUNNER
echo ========================================

cd /d "D:\Code Bridge\ZillowVortex\zillowVortex"

echo Running final build script...
echo This will handle all compatibility issues automatically.

powershell -ExecutionPolicy Bypass -File "build-final.ps1"

echo.
echo Build process completed!
pause
