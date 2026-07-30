$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

Write-Host '1/3 Verificando contenido y TypeScript...' -ForegroundColor Cyan
npm run check

Write-Host '2/3 Generando compilación de producción...' -ForegroundColor Cyan
npm run build

Write-Host '3/3 Validación completada.' -ForegroundColor Green
Write-Host 'Para abrir web y CMS: npm run dev:cms' -ForegroundColor Yellow
Write-Host 'Web: http://localhost:4321' -ForegroundColor Yellow
Write-Host 'CMS: http://localhost:4321/admin/index.html' -ForegroundColor Yellow
