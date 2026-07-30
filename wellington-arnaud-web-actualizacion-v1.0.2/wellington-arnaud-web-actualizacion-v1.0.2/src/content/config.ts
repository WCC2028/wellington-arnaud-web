import { defineCollection, z } from 'astro:content';

const noticias = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    date: z.coerce.date(),
    author: z.string().default('Equipo de Comunicación'),
    category: z.enum(['Gestión y resultados', 'Actividad política', 'Territorios', 'Declaraciones', 'Visión de país', 'Prensa']),
    image: z.string(),
    imageAlt: z.string(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(true),
    sourceLabel: z.string().optional(),
    sourceUrl: z.string().url().optional(),
    tags: z.array(z.string()).default([])
  })
});

const galerias = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['Wellington', 'Familia', 'Trayectoria', 'Territorios', 'Gestión y resultados', 'Obras', 'Comunidades', 'Prensa y entrevistas', 'Actividades', 'Redes sociales', 'PRM']),
    cover: z.string(),
    coverAlt: z.string(),
    location: z.string().optional(),
    description: z.string(),
    images: z.array(z.object({
      src: z.string(),
      alt: z.string(),
      caption: z.string().optional(),
      photographer: z.string().optional()
    })).default([]),
    draft: z.boolean().default(true)
  })
});

const videos = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    youtubeUrl: z.string().url(),
    thumbnail: z.string().optional(),
    category: z.enum(['Trayectoria', 'Resultados', 'Obras', 'Visión de futuro', 'Discursos', 'Entrevistas']),
    date: z.coerce.date(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(true)
  })
});

const eventos = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    province: z.string(),
    municipality: z.string(),
    venue: z.string().optional(),
    address: z.string().optional(),
    locationPublic: z.boolean().default(false),
    format: z.enum(['Presencial', 'Virtual', 'Híbrido']),
    status: z.enum(['Abierto', 'Con inscripción', 'Por invitación', 'Completo', 'Cancelado', 'Reprogramado']),
    registrationUrl: z.string().url().optional(),
    calendarUrl: z.string().url().optional(),
    image: z.string().optional(),
    draft: z.boolean().default(true)
  })
});

export const collections = { noticias, galerias, videos, eventos };
