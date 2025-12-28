import { z } from 'zod';

export const ExperienceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  company: z.string().min(1),
  description: z.string().min(10),
  startYear: z.number().int().min(2000).max(2030),
  endYear: z.number().int().min(2000).max(2030).nullable(),
  order: z.number().int().positive(),
});

export const ExperiencesArraySchema = z.array(ExperienceSchema);

export type Experience = z.infer<typeof ExperienceSchema>;
export type Experiences = z.infer<typeof ExperiencesArraySchema>;
