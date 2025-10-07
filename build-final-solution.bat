@echo off
echo ========================================
echo    ZillowVortex FINAL SOLUTION
echo ========================================

cd /d "D:\Code Bridge\ZillowVortex\zillowVortex"

echo [1/7] Cleaning build directory...
if exist ".next" rmdir /s /q ".next" 2>nul

echo [2/7] Setting environment variables...
set NODE_OPTIONS=--no-deprecation --max-old-space-size=8192
set NPM_CONFIG_ENGINE_STRICT=false
set NPM_CONFIG_FUND=false
set NPM_CONFIG_AUDIT=false

echo [3/7] Installing critters module...
npm install critters --save-dev --no-fund --no-audit --silent

echo [4/7] Creating custom Next.js config without CSS optimization...
echo Creating a config that completely disables CSS optimization...

echo import type { NextConfig } from "next"; > next.config.fixed.ts
echo. >> next.config.fixed.ts
echo const nextConfig: NextConfig = { >> next.config.fixed.ts
echo   output: 'standalone', >> next.config.fixed.ts
echo   // Completely disable all experimental features >> next.config.fixed.ts
echo   experimental: {}, >> next.config.fixed.ts
echo   // Webpack configuration for blockchain libraries >> next.config.fixed.ts
echo   webpack: (config, { isServer }) =^> { >> next.config.fixed.ts
echo     config.resolve.fallback = { >> next.config.fixed.ts
echo       ...config.resolve.fallback, >> next.config.fixed.ts
echo       fs: false, >> next.config.fixed.ts
echo       net: false, >> next.config.fixed.ts
echo       tls: false, >> next.config.fixed.ts
echo       crypto: false, >> next.config.fixed.ts
echo       stream: false, >> next.config.fixed.ts
echo       url: false, >> next.config.fixed.ts
echo       zlib: false, >> next.config.fixed.ts
echo       http: false, >> next.config.fixed.ts
echo       https: false, >> next.config.fixed.ts
echo       assert: false, >> next.config.fixed.ts
echo       os: false, >> next.config.fixed.ts
echo       path: false, >> next.config.fixed.ts
echo     }; >> next.config.fixed.ts
echo     return config; >> next.config.fixed.ts
echo   }, >> next.config.fixed.ts
echo }; >> next.config.fixed.ts
echo. >> next.config.fixed.ts
echo export default nextConfig; >> next.config.fixed.ts

echo [5/7] Replacing config with fixed version...
copy next.config.fixed.ts next.config.ts /y

echo [6/7] Building with fixed configuration...
echo This will use a configuration that completely avoids CSS optimization.
echo Please wait 2-3 minutes...

npm run build

echo [7/7] Checking build result...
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
    echo.
    echo The build was successful by completely disabling CSS optimization!
) else (
    echo.
    echo ✗ Build failed - trying yarn alternative...
    echo.
    echo Installing yarn...
    npm install -g yarn --no-fund --no-audit
    
    echo Installing dependencies with yarn...
    yarn install --silent
    
    echo Building with yarn...
    yarn build
    
    if exist ".next\static" (
        echo ✓ BUILD SUCCESSFUL with Yarn!
        echo ✓ Static files generated
        echo ✓ Your ZillowVortex application is ready!
    ) else (
        echo ✗ All build methods failed
        echo.
        echo The issue is persistent. Try these final solutions:
        echo 1. Update Node.js to version 20.x LTS
        echo 2. Use a different package manager
        echo 3. Contact support for further assistance
    )
)

echo.
pause
