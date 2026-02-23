import { z } from 'zod';
import { ProductSchema } from './product';

export const CartItemSchema = ProductSchema.extend({
  quantity: z.number().min(1),
});

export type CartItem = z.infer<typeof CartItemSchema>;
