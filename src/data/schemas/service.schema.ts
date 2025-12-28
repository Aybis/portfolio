import { z } from 'zod';

export const ServiceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(100),
  description: z.string().min(10).max(500),
  featured: z.boolean().default(false),
  order: z.number().int().positive(),
});

export const ServicesArraySchema = z.array(ServiceSchema);

export type Service = z.infer<typeof ServiceSchema>;
export type Services = z.infer<typeof ServicesArraySchema>;
