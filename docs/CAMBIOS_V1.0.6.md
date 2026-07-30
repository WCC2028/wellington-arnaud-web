# Cambios v1.0.6

- El tamaño del logo del encabezado ya no depende de clases arbitrarias de Tailwind.
- Se aplicó CSS encapsulado y explícito dentro de `Header.astro`, con prioridad `!important`.
- Logo de escritorio fijado en 224 px de ancho y encabezado en 128 px de alto.
- Medidas responsivas separadas para tabletas y teléfonos.
- Se añadió un identificador de versión visible en el HTML para comprobar la actualización.
- Se añadió una cadena de versión al recurso del logo para evitar reutilización de caché.
- El instalador limpia las cachés de Astro, Vite y la carpeta `dist`.
