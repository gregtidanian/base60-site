import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One folder per project in src/content/work/<slug>/ containing index.md and its images.
const work = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      discipline: z.string(),
      // Short paragraph shown in the projects list.
      summary: z.string(),
      // One-line intro at the top of the case study page.
      lede: z.string(),
      tags: z.array(z.string()),
      services: z.array(z.string()),
      client: z.string(),
      clientUrl: z.string().url().optional(),
      year: z.string().optional(),
      order: z.number(),
      draft: z.boolean().default(false),
      // Keep the page live and linked from the site, but ask search engines not to list it.
      noindex: z.boolean().default(false),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // Which part of the cover to keep when it's cropped, e.g. "50% 60%" (left-right, top-bottom).
      coverPosition: z.string().default('50% 50%'),
      // Show the whole cover on a plain background instead of cropping it (for logos).
      coverFit: z.enum(['cover', 'contain']).default('cover'),
      gallery: z
        .array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() }))
        .optional(),
      // Short silent loops. Files live in public/media/<project>/: give the path from /media/.
      videos: z
        .array(z.object({ src: z.string(), poster: z.string(), alt: z.string(), caption: z.string().optional() }))
        .optional(),
    }),
});

export const collections = { work };
