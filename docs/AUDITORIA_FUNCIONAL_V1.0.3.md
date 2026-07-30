# Auditoría funcional — versión 1.0.3

## Alcance revisado

- Navegación principal y pie de página.
- Inicio, Biografía, Resultados, Visión de País, Actualidad, Agenda, Multimedia, Participación, Contacto, Privacidad, Términos y 404.
- Rutas dinámicas de noticias, galerías, prioridades de visión y casos de resultados.
- Imágenes locales y textos alternativos.
- Colecciones de contenido y configuración de Decap CMS.
- Estados vacíos de agenda, noticias y videos.
- Formulario de participación en modo local y arquitectura de producción.

## Validaciones estáticas ejecutadas

- Frontmatter YAML válido en 27 archivos de contenido.
- `config.yml` del CMS parseado correctamente.
- 39 rutas públicas o dinámicas identificadas.
- Cero enlaces internos literales dirigidos a rutas inexistentes.
- Cero referencias a imágenes locales inexistentes.
- Eliminación de eventos ficticios de la vista pública; permanecen como borradores editables en el CMS.
- Eliminación de textos públicos de demostración y fichas incompletas.

## Mejoras funcionales

- Las seis prioridades de Visión de País son seleccionables y tienen lectura completa.
- Los cinco casos emblemáticos de Resultados tienen ficha individual.
- Las cifras monetarias se muestran resumidas y el valor exacto aparece separado.
- Actualidad y Multimedia permiten filtrar por categoría.
- Agenda muestra un estado informativo cuando no existen eventos confirmados.
- El formulario se puede probar localmente sin enviar ni almacenar datos.
- El CMS administra Noticias, Galerías, Videos, Agenda, Visión de País y Casos de Resultados.

## Validación que debe ejecutarse en la computadora del proyecto

El entorno de generación no pudo descargar dependencias de Astro desde su registro npm interno. En el equipo donde las dependencias ya están instaladas deben ejecutarse:

```powershell
npm run check
npm run build
npm run dev:cms
```

## Dependencias externas antes de producción

El front-end y el contenido quedan completos para revisión local. La operación pública definitiva todavía depende de:

- Git Gateway o proveedor de identidad para el CMS.
- Variables y secretos de Cloudflare Turnstile.
- Endpoint seguro de recepción o integración con el WCC.
- URLs definitivas de videos publicados en YouTube.
- Confirmación de correos y WhatsApp oficial.
- Revisión jurídica final de Privacidad y Términos.
- Revalidación editorial de cifras y estados de obras el día de publicación.
