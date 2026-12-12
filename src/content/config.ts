import { defineCollection, z } from 'astro:content';

const recipes = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['smoking', 'cakes', 'traybakes', 'breads', 'cooking', 'rubs', 'sauces']),
    tags: z.array(z.string()).optional().default([]),
    image: z.string().optional(),
    servings: z.number().optional().default(4),
    prepTime: z.string().optional(),
    cookTime: z.string().optional(),
    description: z.string().optional(),
    // Optional eat-at planner: each step is timed backwards from when you want to eat.
    // `before` = minutes before eating; `when` = fixed label instead (e.g. "Night before").
    plan: z.array(z.object({
      label: z.string(),
      before: z.number().int().nonnegative().optional(),
      when: z.string().optional(),
    })).optional(),
    // Optional tin the recipe was written for, e.g. "8in round", "20cm square", "9x13in".
    // If missing, the tin converter looks for one in the method text.
    tin: z.string().optional(),
    // Optional smoking extras: recipes this goes with (slugs like "rubs/brisketrub") and wood to use.
    pairs: z.array(z.string()).optional(),
    wood: z.array(z.string()).optional(),
  }),
});

export const collections = { recipes };
