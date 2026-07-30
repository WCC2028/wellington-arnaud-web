$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "Limpiando una instalacion incompleta..." -ForegroundColor Cyan
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue

Write-Host "Instalando dependencias..." -ForegroundColor Cyan
npm install

Write-Host "Iniciando Wellington Arnaud Web..." -ForegroundColor Green
npm run dev
