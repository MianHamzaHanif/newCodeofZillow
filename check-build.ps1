# Build Status Checker for ZillowVortex
Write-Host "Checking ZillowVortex build status..." -ForegroundColor Green

# Check if .next directory exists
if (Test-Path ".next") {
    Write-Host "✓ .next directory exists" -ForegroundColor Green
    
    # Check for static files
    if (Test-Path ".next\static") {
        Write-Host "✓ Static files found" -ForegroundColor Green
        $staticFiles = Get-ChildItem ".next\static" -Recurse | Measure-Object
        Write-Host "  Static files count: $($staticFiles.Count)" -ForegroundColor Cyan
    } else {
        Write-Host "✗ No static files found" -ForegroundColor Red
    }
    
    # Check for build manifest
    if (Test-Path ".next\build-manifest.json") {
        Write-Host "✓ Build manifest found" -ForegroundColor Green
    } else {
        Write-Host "✗ No build manifest found" -ForegroundColor Red
    }
    
    # Check for server files
    if (Test-Path ".next\server") {
        Write-Host "✓ Server files found" -ForegroundColor Green
    } else {
        Write-Host "✗ No server files found" -ForegroundColor Red
    }
    
    # Show recent files
    Write-Host "`nRecent build files:" -ForegroundColor Yellow
    Get-ChildItem ".next" -Recurse | Sort-Object LastWriteTime -Descending | Select-Object -First 10 | Format-Table Name, Length, LastWriteTime
    
} else {
    Write-Host "✗ .next directory not found - build may not have completed" -ForegroundColor Red
}

# Check package.json scripts
Write-Host "`nAvailable build commands:" -ForegroundColor Yellow
Write-Host "  npm run build    - Standard build" -ForegroundColor Cyan
Write-Host "  npm run dev      - Development server" -ForegroundColor Cyan
Write-Host "  npm run start    - Production server" -ForegroundColor Cyan
Write-Host "  npm run lint     - Code linting" -ForegroundColor Cyan
