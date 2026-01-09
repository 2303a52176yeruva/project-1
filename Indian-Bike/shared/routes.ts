import { z } from 'zod';
import { insertBikeSchema, bikes } from './schema';

// ============================================
// SHARED ERROR SCHEMAS
// ============================================
export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

// ============================================
// API CONTRACT
// ============================================
export const api = {
  bikes: {
    list: {
      method: 'GET' as const,
      path: '/api/bikes',
      responses: {
        200: z.array(z.custom<typeof bikes.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/bikes/:id',
      responses: {
        200: z.custom<typeof bikes.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    recommend: {
      method: 'POST' as const,
      path: '/api/recommendations',
      input: z.object({
        posture: z.string(),
        minCC: z.number(),
        maxCC: z.number(),
        budget: z.number(),
      }),
      responses: {
        200: z.object({
          recommendedBikes: z.array(z.custom<typeof bikes.$inferSelect>()),
          aiReasoning: z.string(),
        }),
        500: errorSchemas.internal,
      },
    }
  },
};

// ============================================
// HELPER
// ============================================
export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

// ============================================
// TYPE HELPERS
// ============================================
export type BikeInput = z.infer<typeof insertBikeSchema>;
export type RecommendationInput = z.infer<typeof api.bikes.recommend.input>;
export type RecommendationResult = z.infer<typeof api.bikes.recommend.responses[200]>;
