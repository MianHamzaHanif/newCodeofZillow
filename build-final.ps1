# ZillowVortex Final Build Script
Write-Host "========================================" -ForegroundColor Green
Write-Host "   ZillowVortex FINAL BUILD SCRIPT" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green

# Set working directory
Set-Location "D:\Code Bridge\ZillowVortex\zillowVortex"

Write-Host "`n[1/7] Cleaning previous build..." -ForegroundColor Yellow
if (Test-Path ".next") {
    Remove-Item -Recurse -Force ".next" -ErrorAction SilentlyContinue
    Write-Host "✓ Cleaned previous build" -ForegroundColor Green
}

Write-Host "`n[2/7] Setting environment variables..." -ForegroundColor Yellow
$env:NODE_OPTIONS = "--no-deprecation --max-old-space-size=8192"
$env:NPM_CONFIG_ENGINE_STRICT = "false"
$env:NPM_CONFIG_FUND = "false"
$env:NPM_CONFIG_AUDIT = "false"

Write-Host "`n[3/7] Installing critters module..." -ForegroundColor Yellow
npm install critters --save-dev --no-fund --no-audit --silent

Write-Host "`n[4/7] Installing compatible npm version..." -ForegroundColor Yellow
npm install -g npm@10.9.0 --no-fund --no-audit

Write-Host "`n[5/7] Building with compatible npm..." -ForegroundColor Yellow
Write-Host "This may take 2-3 minutes, please wait..." -ForegroundColor Cyan

# Try building with compatible npm
try {
    npm@10.9.0 run build
    $buildSuccess = $true
} catch {
    Write-Host "Compatible npm build failed, trying standard build..." -ForegroundColor Yellow
    npm run build
    $buildSuccess = $true
}

Write-Host "`n[6/7] Checking build result..." -ForegroundColor Yellow
if (Test-Path ".next\static") {
    Write-Host "✓ BUILD SUCCESSFUL!" -ForegroundColor Green
    Write-Host "✓ Static files generated" -ForegroundColor Green
    Write-Host "✓ Build completed successfully" -ForegroundColor Green
    
    Write-Host "`nBuild artifacts:" -ForegroundColor Cyan
    Get-ChildItem ".next" | Select-Object Name, Length, LastWriteTime
    
    Write-Host "`n========================================" -ForegroundColor Green
    Write-Host "   🎉 BUILD COMPLETED SUCCESSFULLY! 🎉" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "`nYour ZillowVortex application is ready!" -ForegroundColor Green
    Write-Host "`nNext steps:" -ForegroundColor Yellow
    Write-Host "1. Start production server: npm run start" -ForegroundColor Cyan
    Write-Host "2. Export static files: npm run export" -ForegroundColor Cyan
    Write-Host "3. Deploy to hosting platform" -ForegroundColor Cyan
    
} else {
    Write-Host "✗ Build failed - trying yarn alternative..." -ForegroundColor Red
    
    Write-Host "`nInstalling yarn..." -ForegroundColor Yellow
    npm install -g yarn --no-fund --no-audit
    
    Write-Host "`nInstalling dependencies with yarn..." -ForegroundColor Yellow
    yarn install --silent
    
    Write-Host "`nBuilding with yarn..." -ForegroundColor Yellow
    yarn build
    
    if (Test-Path ".next\static") {
        Write-Host "✓ BUILD SUCCESSFUL with Yarn!" -ForegroundColor Green
        Write-Host "✓ Static files generated" -ForegroundColor Green
    } else {
        Write-Host "✗ All build methods failed" -ForegroundColor Red
        Write-Host "`nFinal troubleshooting:" -ForegroundColor Yellow
        Write-Host "1. Check Node.js version: node --version" -ForegroundColor Cyan
        Write-Host "2. Try updating Node.js to version 20.x LTS" -ForegroundColor Cyan
        Write-Host "3. Clear node_modules: Remove-Item -Recurse -Force node_modules" -ForegroundColor Cyan
        Write-Host "4. Reinstall: npm install" -ForegroundColor Cyan
        exit 1
    }
}

Write-Host "`nBuild process completed successfully!" -ForegroundColor Green
