# Aplicar actualización 1.0.2 sobre el proyecto existente

1. Detén Astro en PowerShell con `Ctrl + C`.
2. Abre `C:\Wellington-Arnaud-Web` en el Explorador de archivos.
3. Copia **todo el contenido** de esta carpeta de actualización dentro de `C:\Wellington-Arnaud-Web`.
4. Acepta **Reemplazar los archivos en el destino**.
5. No elimines la carpeta `node_modules`; esta actualización no requiere reinstalar dependencias.
6. En PowerShell ejecuta:

```powershell
cd C:\Wellington-Arnaud-Web
npm run dev:cms
```

7. Abre:

- Web: `http://localhost:4321/`
- CMS: `http://localhost:4321/admin/`

La portada debe mostrar `perfil_principal` y el encabezado debe utilizar `01_logoprincipal`.
