@echo off
echo Starting simple build process...
cd /d "D:\Code Bridge\ZillowVortex\zillowVortex"

echo Setting environment variables...
set NODE_OPTIONS=--no-deprecation --max-old-space-size=4096

echo Running build...
start /wait npm run build

echo Build process completed!
echo Checking build output...
if exist ".next\static" (
    echo Build successful! Static files found.
    dir ".next\static" /s
) else (
    echo Build may have failed - no static files found.
)

pause
