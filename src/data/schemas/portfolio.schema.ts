import { z } from 'zod';

export const PortfolioItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  category: z.string().min(1),
  tech: z.string().min(1),
  image: z.string().min(1),
  gridSpan: z.enum(['small', 'medium', 'large']),
  order: z.number().int().positive(),
});

export const PortfolioItemsArraySchema = z.array(PortfolioItemSchema);

export type PortfolioItem = z.infer<typeof PortfolioItemSchema>;
export type PortfolioItems = z.infer<typeof PortfolioItemsArraySchema>;
