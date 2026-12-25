import { defineCollection, defineContentConfig, z } from '@nuxt/content'

// ============================================================
// REUSABLE SCHEMA FACTORIES
// Defined once and reused across both EN and ID collections
// ============================================================

const createBaseSchema = () => z.object({
  title: z.string(),
  description: z.string()
})

const createButtonSchema = () => z.object({
  label: z.string(),
  icon: z.string().optional(),
  to: z.string().optional(),
  color: z.enum(['primary', 'neutral', 'success', 'warning', 'error', 'info']).optional(),
  size: z.enum(['xs', 'sm', 'md', 'lg', 'xl']).optional(),
  variant: z.enum(['solid', 'outline', 'subtle', 'soft', 'ghost', 'link']).optional(),
  target: z.enum(['_blank', '_self']).optional()
})

const createImageSchema = () => z.object({
  src: z.string().editor({ input: 'media' }),
  alt: z.string()
})

const createAuthorSchema = () => z.object({
  name: z.string(),
  description: z.string().optional(),
  username: z.string().optional(),
  twitter: z.string().optional(),
  to: z.string().optional(),
  avatar: createImageSchema().optional()
})

const createTestimonialSchema = () => z.object({
  quote: z.string(),
  author: createAuthorSchema()
})

const createIndexSchema = () => z.object({
  hero: z.object({
    greeting: z.string().optional(),
    links: z.array(createButtonSchema()),
    images: z.array(createImageSchema())
  }),
  about: createBaseSchema(),
  projects: createBaseSchema(),
  experience: createBaseSchema().extend({
    items: z.array(z.object({
      date: z.string(),
      position: z.string(),
      company: z.object({
        name: z.string(),
        url: z.string(),
        logo: z.string().editor({ input: 'icon' }),
        color: z.string()
      })
    }))
  }),
  testimonials: z.array(createTestimonialSchema()).optional(),
  blog: createBaseSchema(),
  faq: createBaseSchema().extend({
    categories: z.array(
      z.object({
        title: z.string().nonempty(),
        questions: z.array(
          z.object({
            label: z.string().nonempty(),
            content: z.string().nonempty()
          })
        )
      })
    )
  })
})

const createProjectSchema = () => z.object({
  title: z.string().nonempty(),
  description: z.string().nonempty(),
  image: z.string().nonempty().editor({ input: 'media' }),
  url: z.string().optional(),
  demoUrl: z.string().optional(),
  github: z.string().optional(),
  repos: z.array(z.object({
    label: z.string().nonempty(),
    url: z.string().nonempty()
  })).optional(),
  tags: z.array(z.string()),
  date: z.string(),
  order: z.number().optional(),
  role: z.string().optional(),
  status: z.string().optional(),
  category: z.string().optional(),
  overview: z.array(z.string()).optional(),
  features: z.array(z.object({
    title: z.string().nonempty(),
    description: z.string().nonempty(),
    icon: z.string().optional()
  })).optional(),
  architecture: z.array(z.string()).optional()
})

const createBlogSchema = () => z.object({
  minRead: z.number(),
  date: z.date(),
  image: z.string().nonempty().editor({ input: 'media' }),
  author: createAuthorSchema()
})

const createPagesSchema = () => z.object({
  links: z.array(createButtonSchema()).optional()
})

const createAboutSchema = () => z.object({
  content: z.object({}),
  images: z.array(createImageSchema()),
  skills: z.array(z.string()).optional()
})

const createLocaleCollections = (lang: 'en' | 'id') => ({
  [`index_${lang}`]: defineCollection({
    type: 'page',
    source: `${lang}/index.yml`,
    schema: createIndexSchema()
  }),
  [`projects_${lang}`]: defineCollection({
    type: 'data',
    source: `${lang}/projects/*.yml`,
    schema: createProjectSchema()
  }),
  [`blog_${lang}`]: defineCollection({
    type: 'page',
    source: `${lang}/blog/*.md`,
    schema: createBlogSchema()
  }),
  [`pages_${lang}`]: defineCollection({
    type: 'page',
    source: [
      { include: `${lang}/projects.yml` },
      { include: `${lang}/blog.yml` }
    ],
    schema: createPagesSchema()
  }),
  [`about_${lang}`]: defineCollection({
    type: 'page',
    source: `${lang}/about.yml`,
    schema: createAboutSchema()
  })
})

export default defineContentConfig({
  collections: {
    ...createLocaleCollections('en'),
    ...createLocaleCollections('id')
  }
})
