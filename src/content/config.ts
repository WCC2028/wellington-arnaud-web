import { defineCollection, z } from 'astro:content';

const noticias = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(), excerpt: z.string(), date: z.coerce.date(),
    author: z.string().default('Equipo de Comunicación'),
    category: z.enum(['Gestión y resultados','Actividad política','Territorios','Declaraciones','Visión de país','Prensa']),
    image: z.string(), imageAlt: z.string(), featured: z.boolean().default(false),
    draft: z.boolean().default(true), sourceLabel: z.string().optional(), sourceUrl: z.string().url().optional(),
    tags: z.array(z.string()).default([])
  })
});

const galerias = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(), date: z.coerce.date(),
    category: z.enum(['Wellington','Familia','Trayectoria','Territorios','Gestión y resultados','Obras','Comunidades','Prensa y entrevistas','Actividades','Redes sociales','PRM']),
    cover: z.string(), coverAlt: z.string(), location: z.string().optional(), description: z.string(),
    images: z.array(z.object({ src:z.string(), alt:z.string(), caption:z.string().optional(), photographer:z.string().optional() })).min(1),
    draft: z.boolean().default(true)
  })
});

const videos = defineCollection({
  type: 'content',
  schema: z.object({
    title:z.string(), description:z.string(), youtubeUrl:z.string().url(), thumbnail:z.string().optional(),
    category:z.enum(['Trayectoria','Resultados','Obras','Visión de futuro','Discursos','Entrevistas','Territorio']),
    date:z.coerce.date(), featured:z.boolean().default(false), draft:z.boolean().default(true)
  })
});

const eventos = defineCollection({
  type: 'content',
  schema: z.object({
    title:z.string(), summary:z.string(), startDate:z.coerce.date(), endDate:z.coerce.date().optional(),
    province:z.string(), municipality:z.string(), venue:z.string().optional(), address:z.string().optional(),
    locationPublic:z.boolean().default(false), format:z.enum(['Presencial','Virtual','Híbrido']),
    status:z.enum(['Abierto','Con inscripción','Por invitación','Completo','Cancelado','Reprogramado']),
    registrationUrl:z.string().url().optional(), calendarUrl:z.string().url().optional(), image:z.string().optional(), draft:z.boolean().default(true)
  })
});

const vision = defineCollection({
  type:'content',
  schema:z.object({
    order:z.number().int().min(1).max(6), title:z.string(), formalTitle:z.string(), excerpt:z.string(), purpose:z.string(), message:z.string(),
    image:z.string(), imageAlt:z.string(), themes:z.array(z.string()).min(1),
    principles:z.array(z.object({title:z.string(),description:z.string()})).min(1),
    sources:z.array(z.object({label:z.string(),url:z.string().url()})).default([]), draft:z.boolean().default(false)
  })
});

const resultados = defineCollection({
  type:'content',
  schema:z.object({
    order:z.number().int().min(1), title:z.string(), shortTitle:z.string(), location:z.string(), status:z.string(), summary:z.string(),
    image:z.string(), imageAlt:z.string(), gallery:z.array(z.object({src:z.string(),alt:z.string(),caption:z.string().optional()})).default([]),
    metrics:z.array(z.object({value:z.string(),label:z.string()})).default([]), sourceNote:z.string().optional(),
    sources:z.array(z.object({label:z.string(),url:z.string().url()})).default([]), draft:z.boolean().default(false)
  })
});

const indicadores = defineCollection({
  type:'content',
  schema:z.object({
    order:z.number().int().min(1), value:z.string(), exactValue:z.string().optional(), title:z.string(), shortLabel:z.string(), summary:z.string(),
    period:z.string(), image:z.string(), imageAlt:z.string(), relatedResult:z.string().optional(),
    sources:z.array(z.object({label:z.string(),url:z.string().url().optional()})).default([]), draft:z.boolean().default(false)
  })
});

const configuracion = defineCollection({
  type:'content',
  schema:z.object({ page:z.string() }).passthrough()
});

export const collections={noticias,galerias,videos,eventos,vision,resultados,indicadores,configuracion};
