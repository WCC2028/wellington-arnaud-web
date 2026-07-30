# Auditoría de los 18 cambios — Wellington Arnaud Web v1.1.1

## Estado general

Los 18 cambios solicitados mediante capturas fueron incorporados en una sola revisión integral. El contenido editorial principal queda administrable desde Decap CMS.

## Matriz de cumplimiento

1. Eliminado “Aspirante presidencial del PRM” del hero.
2. Cifras resumidas en una línea; eliminadas etiquetas rojas y fuentes repetitivas en tarjetas.
3. Actualidad ampliada a seis noticias; fechas eliminadas de tarjetas.
4. Galería territorial equilibrada con seis fotografías y diseño uniforme.
5. “Territorio y cercanía” dispone de portada, imágenes y contador válido.
6. Incorporados seis Shorts oficiales de YouTube.
7. Marca de agua incorporada en la biografía.
8. Encabezado de resultados sustituido por información pública útil.
9. Ocho indicadores enlazan a páginas individuales con lectura completa.
10. Seis obras emblemáticas enlazan a páginas individuales con imágenes y fuentes.
11. Eliminada la sección “Jerarquía documental”.
12. Introducción de Visión de País reescrita con enfoque ciudadano y realista.
13. Seis pilares desarrollados como páginas completas con imágenes y referencias públicas.
14. Bloque de escucha actualizado con el CTA “Queremos escucharte”.
15. Retícula de noticias equilibrada y sin fechas visibles.
16. Encabezado de Agenda sustituido por información práctica para visitantes.
17. Galerías uniformadas; ninguna queda sin portada o fotografías.
18. Participación actualizada con “Aquí puedes ser parte del equipo” y mensaje motivador.

## CMS

El panel administra:

- Menú, logo, redes, contacto y footer.
- Portada y todas sus secciones.
- Biografía, credenciales, experiencia y línea de tiempo.
- Resultados, indicadores, obras, galerías y fuentes.
- Visión de País y sus seis pilares.
- Noticias.
- Videos de YouTube.
- Agenda y eventos.
- Participación.
- Contacto.
- Política de privacidad y términos de uso.

## Validaciones realizadas

- 53 archivos de contenido con frontmatter YAML válido.
- `config.yml` del CMS válido.
- 46 rutas públicas o dinámicas contempladas.
- 0 enlaces internos literales rotos.
- 0 referencias de imágenes locales inexistentes.
- 9 galerías con portada y al menos una imagen.
- 6 noticias, 6 videos, 6 obras, 8 indicadores y 6 pilares de visión.
- Eliminación comprobada de textos internos o provisionales señalados por el usuario.

## Validación pendiente en la computadora del usuario

La compilación completa debe ejecutarse con `npm run build` en la instalación local, porque el registro de paquetes del entorno de generación no dispone de los paquetes de Astro requeridos. Esta limitación no afecta los archivos entregados ni las dependencias ya instaladas en el equipo local.
