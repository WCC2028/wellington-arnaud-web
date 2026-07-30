# Cambios v1.1.2

Correcciones posteriores a la revisión visual del usuario, aplicadas y verificadas en orden:

1. **Tarjetas de resultados en Inicio:** cifras largas contenidas, tipografía adaptable, retícula con columnas `minmax(0,1fr)` y CTA abreviado.
2. **Tarjetas de Resultados verificables:** mismo sistema de contención para los ocho indicadores, alturas uniformes y enlaces equilibrados.
3. **Referencias públicas:** eliminados los globos públicos de referencias, fuentes oficiales y textos de respaldo; los datos permanecen disponibles internamente en el CMS.
4. **Galería territorial:** composición limitada a cinco imágenes, con una central y dos a cada lado.
5. **Videos:** miniaturas en `maxresdefault`, con respaldo automático a `sddefault`, `hqdefault` y placeholder; presentación uniforme y carga diferida.
6. **Alineación integral de resultados:** CTA abreviados, títulos controlados, filas de igual altura y valor principal adaptable.
7. **Galerías:** eliminada la nota “Banco visual autorizado…” de las nueve galerías y su espacio vacío asociado.

## Validación

- No quedan cadenas públicas “Referencias públicas”, “Fuentes oficiales” ni “Banco visual autorizado e integrado al sitio”.
- La galería territorial de Inicio contiene exactamente cinco fotografías.
- Los ocho indicadores utilizan clases de tamaño según la longitud del valor.
- Las cantidades más largas caben dentro del ancho útil estimado de las tarjetas de escritorio.
- Las miniaturas de YouTube priorizan la resolución máxima y cuentan con tres niveles de respaldo.
