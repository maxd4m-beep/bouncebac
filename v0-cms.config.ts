import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    quickPlans: defineCollection({
      label: 'Quick Plans',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea(),
        category: z.enum(['meal-plan', 'weight-training', 'calisthenics', 'bodyweight-training']),
        duration: z.string().min(1),
        calorieTarget: z.string().optional(),
        priceInCents: z.number().int().positive().optional(),
        status: z.enum(['draft', 'published', 'coming-soon']).default('draft'),
        sortOrder: z.number().int().default(0),
        highlights: z.array(z.string()).default([]),
      }),
    }),
  },
})
