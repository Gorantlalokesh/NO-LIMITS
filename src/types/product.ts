import { z } from 'zod';

export const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
  image: z.string().url().optional(),
  freshness: z.string().optional(),
});

export type Product = z.infer<typeof ProductSchema>;
