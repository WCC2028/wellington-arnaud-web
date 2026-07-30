# Wellington Arnaud — Plataforma web Jamstack

Plataforma política estática construida con Astro, TypeScript, Tailwind CSS, Decap CMS y Cloudflare Pages.

## Características

- SSG estático y rápido.
- Diseño presidencial azul, rojo y blanco.
- Tipografía moderada para evitar ruido visual.
- Imágenes locales en `public/assets/images/`.
- YouTube con carga diferida y dominio `youtube-nocookie.com`.
- CMS integral para configuración general, páginas, noticias, indicadores, obras, Visión de País, galerías, videos y agenda.
- Flujo editorial basado en Git.
- Pages Function para participación, Turnstile e integración desacoplada con WCC.
- Encabezados de seguridad.
- Controles de accesibilidad y objetivo WCAG 2.2 AA.

## 1. Requisitos

- Node.js 20 o superior.
- npm 10 o superior.
- Git.
- Cuenta institucional de GitHub.
- Cuenta institucional de Cloudflare.

## 2. Instalación local

```bash
npm install
cp .env.example .env
npm run dev
```

Abrir `http://localhost:4321`.

## 3. Probar el CMS local

En una sola terminal:

```bash
npm run dev:cms
```

Abrir `http://localhost:4321/admin/index.html`. El servidor local de Decap modifica archivos Markdown directamente; no requiere autenticación.

## 4. Probar Pages Functions y Turnstile

Crear `.dev.vars` a partir de `.env.example` y ejecutar:

```bash
npm run build
npm run preview:pages
```

Abrir la URL indicada por Wrangler, normalmente `http://localhost:8788`.

## 5. Gestión de imágenes y banco visual integrado

La versión 1.0.2 incorpora el banco visual autorizado y optimizado en formato WebP. Las imágenes procesadas no conservan metadatos EXIF ni ubicaciones sensibles.

Rutas principales:

```text
public/assets/images/brand/
public/assets/images/candidato/
public/assets/images/trayectoria/
public/assets/images/territorio/
public/assets/images/obras/
public/assets/images/comunidades/
public/assets/images/prensa/
public/assets/images/actividades/
public/assets/images/familia/
public/assets/images/redes/
public/assets/images/uploads/
```

Identidad principal:

```text
public/assets/images/brand/logo-wellington-principal.webp
```

Imagen de portada:

```text
public/assets/images/candidato/perfil-principal.webp
```

Las nuevas imágenes cargadas desde Decap CMS se guardan en `public/assets/images/uploads/`. El inventario completo está en `docs/INVENTARIO_MULTIMEDIA.csv`.

## 6. CMS — administración integral

Colecciones configuradas en `public/admin/config.yml`:

- Noticias.
- Galería.
- Videos de YouTube.
- Agenda / Eventos.
- Visión de País.
- Casos de Resultados.

La URL de video se valida para aceptar únicamente YouTube o youtu.be.

### Producción

Antes de habilitar `/admin/` debe configurarse el Git Gateway/servicio de identidad institucional descrito en `docs/CMS_AUTH.md`.

## 7. GitHub

```bash
git init
git add .
git commit -m "feat: plataforma inicial Wellington Arnaud"
git branch -M main
git remote add origin https://github.com/wellingtonarnaud/wellington-arnaud-web.git
git push -u origin main
```

Sustituir la organización y repositorio por los definitivos.

## 8. Cloudflare Pages

En Cloudflare:

1. Workers & Pages.
2. Create application.
3. Pages.
4. Import an existing Git repository.
5. Seleccionar el repositorio.
6. Production branch: `main`.
7. Build command: `npm run build`.
8. Build directory: `dist`.
9. Añadir las variables y secretos.

Variables públicas:

```text
PUBLIC_FORMS_ENDPOINT
PUBLIC_TURNSTILE_SITE_KEY
```

Secretos de Pages Functions:

```text
TURNSTILE_SECRET_KEY
WCC_INGEST_URL
WCC_INGEST_TOKEN
```

Variables de control:

```text
ALLOW_DEMO_SUBMISSIONS=false
ALLOWED_ORIGIN=https://wellingtonarnaud.com
```

## 9. Staging

Usar `staging.wellingtonarnaud.com` o los preview deployments de Pages. Agregar `noindex` y proteger el entorno con Cloudflare Access antes de compartirlo.

## 10. Pendientes antes de producción

- Publicar los videos recibidos en el canal oficial de YouTube y agregar sus URL desde el CMS.
- Validar TikTok.
- Crear o validar LinkedIn.
- Asignar WhatsApp Business oficial.
- Revisar política de privacidad con asesoría jurídica.
- Configurar Git Gateway/identidad.
- Conectar WCC.
- Auditar todas las cifras y fuentes en fecha de publicación.
- Ejecutar pruebas Lighthouse, accesibilidad, formularios, dispositivos y redirecciones.
- Revisar `docs/INVENTARIO_VIDEOS_PENDIENTES.md` y eliminar el archivo de video duplicado antes de publicarlo.

## Corrección de instalación ETARGET

La versión 1.0.1 corrige la referencia de `@cloudflare/workers-types` que impedía ejecutar `npm install`.

En Windows también puede ejecutarse:

```powershell
powershell -ExecutionPolicy Bypass -File .\REPARAR-INSTALACION.ps1
```


## 11. Validación de la versión 1.0.3

Ejecutar:

```powershell
.\VALIDAR-PROYECTO.ps1
```

También puede utilizarse:

```bash
npm run check
npm run build
npm run dev:cms
```

La versión 1.0.3 incorpora lecturas completas para Visión de País, fichas individuales de resultados, agenda sin contenido ficticio, filtros de contenido y una revisión funcional documentada en `docs/AUDITORIA_FUNCIONAL_V1.0.3.md`.


## Versión 1.1.0
La versión 1.1.0 incorpora la administración integral del website y los 18 cambios aprobados durante la revisión visual.


## Versión 1.1.1

Esta versión incorpora la revisión consolidada de 18 cambios y amplía Decap CMS para administrar el contenido editorial principal de la plataforma, incluyendo configuración general, portada, biografía, resultados, Visión de País, noticias, galerías, videos, agenda, participación, contacto y textos legales.

Antes de publicar:

```powershell
npm run build
```

La carpeta de salida para Cloudflare Pages es `dist`.
