# Validación técnica v1.1.1

## Pruebas estáticas superadas

- YAML del CMS: válido.
- Frontmatter de contenido: 53/53 válido.
- Imágenes locales: 0 referencias faltantes.
- Enlaces internos literales: 0 rutas faltantes.
- Galerías: 9/9 con portada e imágenes.
- Noticias: 6.
- Videos oficiales: 6.
- Obras emblemáticas: 6.
- Indicadores: 8.
- Pilares de Visión de País: 6.

## Prueba final local

```powershell
cd C:\Wellington-Arnaud-Web
npm run build
```

El comando debe finalizar sin errores y crear la carpeta `dist` antes del despliegue en Cloudflare Pages.
