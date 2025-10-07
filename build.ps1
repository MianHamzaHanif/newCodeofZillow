# PowerShell Build Script for ZillowVortex
Write-Host "Starting ZillowVortex build process..." -ForegroundColor Green

# Set working directory
Set-Location "D:\Code Bridge\ZillowVortex\zillowVortex"

# Check if we're in the right directory
if (-not (Test-Path "package.json")) {
    Write-Host "Error: package.json not found. Please run this script from the project root." -ForegroundColor Red
    exit 1
}

# Check Node.js version
Write-Host "Checking Node.js version..." -ForegroundColor Yellow
node --version

# Check dependencies
Write-Host "Checking dependencies..." -ForegroundColor Yellow
npm list --depth=0

# Run lint check
Write-Host "Running ESLint check..." -ForegroundColor Yellow
npm run lint

if ($LASTEXITCODE -ne 0) {
    Write-Host "Lint check failed. Please fix the issues before building." -ForegroundColor Red
    exit 1
}

# Set environment variables for build
$env:NODE_OPTIONS = "--no-deprecation --max-old-space-size=4096"

# Run the build
Write-Host "Starting Next.js build..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -eq 0) {
    Write-Host "Build completed successfully!" -ForegroundColor Green
    Write-Host "Build output is available in .next folder" -ForegroundColor Green
    
    # Check build output
    if (Test-Path ".next") {
        Write-Host "Build artifacts found:" -ForegroundColor Cyan
        Get-ChildItem ".next" | Select-Object Name, Length, LastWriteTime
    }
} else {
    Write-Host "Build failed with exit code $LASTEXITCODE" -ForegroundColor Red
    Write-Host "Please check the error messages above" -ForegroundColor Red
    exit 1
}

Write-Host "Build process completed!" -ForegroundColor Green
