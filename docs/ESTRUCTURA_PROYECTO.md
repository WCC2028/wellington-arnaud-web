# Estructura del proyecto — versión 1.0.2

```text
wellington-arnaud-web/
├── docs/
│   ├── ANALISIS_REFERENCIA.md
│   ├── CMS_AUTH.md
│   ├── DECISIONES_FASE_4.md
│   ├── ESTRUCTURA_PROYECTO.md
│   ├── INVENTARIO_MULTIMEDIA.csv
│   ├── INVENTARIO_VIDEOS_PENDIENTES.csv
│   └── INVENTARIO_VIDEOS_PENDIENTES.md
├── functions/
│   └── api/participa.ts
├── public/
│   ├── admin/
│   │   ├── config.yml
│   │   └── index.html
│   ├── assets/images/
│   │   ├── brand/
│   │   ├── candidato/
│   │   ├── trayectoria/
│   │   ├── territorio/
│   │   ├── obras/
│   │   ├── comunidades/
│   │   ├── prensa/
│   │   ├── actividades/
│   │   ├── familia/
│   │   ├── redes/
│   │   └── uploads/
│   ├── _headers
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── AccessibilityControls.astro
│   │   ├── AgendaSection.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── NewsSection.astro
│   │   ├── ParticipationSection.astro
│   │   ├── ResultsSection.astro
│   │   ├── TerritoryGallery.astro
│   │   ├── VideoGallery.astro
│   │   └── YouTubeLite.astro
│   ├── content/
│   │   ├── eventos/
│   │   ├── galerias/          # 9 galerías importadas
│   │   ├── noticias/
│   │   ├── videos/            # Solo URL de YouTube
│   │   └── config.ts
│   ├── layouts/BaseLayout.astro
│   ├── pages/
│   │   ├── actualidad/
│   │   ├── agenda/
│   │   ├── biografia/
│   │   ├── multimedia/
│   │   │   ├── index.astro
│   │   │   └── galerias/[slug].astro
│   │   ├── participa/
│   │   ├── privacidad/
│   │   ├── resultados/
│   │   ├── terminos/
│   │   ├── vision-de-pais/
│   │   └── index.astro
│   ├── styles/global.css
│   └── env.d.ts
├── .env.example
├── astro.config.mjs
├── package.json
├── README.md
├── tailwind.config.mjs
├── tsconfig.json
└── wrangler.toml
```

## Activos principales

- Logo activo: `public/assets/images/brand/logo-wellington-principal.webp`.
- Fotografía de portada: `public/assets/images/candidato/perfil-principal.webp`.
- Cargas nuevas del CMS: `public/assets/images/uploads/`.
- Los MP4 recibidos no forman parte del directorio público; deben publicarse primero en YouTube.
