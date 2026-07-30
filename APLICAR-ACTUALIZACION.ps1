$ErrorActionPreference = 'Stop'
$source = $PSScriptRoot
$target = 'C:\Wellington-Arnaud-Web'

if (-not (Test-Path $target)) {
  throw "No se encontró el proyecto en $target"
}

$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$backup = Join-Path $target "backup-v1.0.4-$stamp"
New-Item -ItemType Directory -Force -Path "$backup\src\components", "$backup\src\styles", "$backup\public\assets\images\brand" | Out-Null

$filesToBackup = @(
  @{ From = "$target\src\components\Header.astro"; To = "$backup\src\components\Header.astro" },
  @{ From = "$target\src\components\Hero.astro"; To = "$backup\src\components\Hero.astro" },
  @{ From = "$target\src\styles\global.css"; To = "$backup\src\styles\global.css" },
  @{ From = "$target\package.json"; To = "$backup\package.json" }
)
foreach ($item in $filesToBackup) {
  if (Test-Path $item.From) { Copy-Item $item.From $item.To -Force }
}

Write-Host 'Detén npm run dev:cms antes de continuar.' -ForegroundColor Yellow
Copy-Item "$source\src\components\Header.astro" "$target\src\components\Header.astro" -Force
Copy-Item "$source\src\components\Hero.astro" "$target\src\components\Hero.astro" -Force
Copy-Item "$source\src\styles\global.css" "$target\src\styles\global.css" -Force
New-Item -ItemType Directory -Force -Path "$target\public\assets\images\brand" | Out-Null
Copy-Item "$source\public\assets\images\brand\logo-wellington-watermark.webp" "$target\public\assets\images\brand\logo-wellington-watermark.webp" -Force
New-Item -ItemType Directory -Force -Path "$target\docs" | Out-Null
Copy-Item "$source\docs\CAMBIOS_V1.0.4.md" "$target\docs\CAMBIOS_V1.0.4.md" -Force
Copy-Item "$source\package.json" "$target\package.json" -Force

Write-Host "Actualización 1.0.4 aplicada. Respaldo: $backup" -ForegroundColor Green
Write-Host 'Ejecuta: cd C:\Wellington-Arnaud-Web' -ForegroundColor Cyan
Write-Host 'Luego: npm run dev:cms' -ForegroundColor Cyan
