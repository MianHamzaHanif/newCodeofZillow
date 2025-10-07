@echo off
echo Starting build process...
cd /d "D:\Code Bridge\ZillowVortex\zillowVortex"

echo Checking dependencies...
npm list --depth=0

echo Running lint check...
npm run lint

echo Starting Next.js build...
set NODE_OPTIONS=--no-deprecation --max-old-space-size=4096
npm run build

if %ERRORLEVEL% EQU 0 (
    echo Build completed successfully!
    echo Build output is available in .next folder
) else (
    echo Build failed with error code %ERRORLEVEL%
    echo Please check the error messages above
)

pause
