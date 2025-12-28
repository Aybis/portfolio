import { z } from 'zod';

export const TestimonialSchema = z.object({
  id: z.string().min(1),
  quote: z.string().min(10),
  author: z.string().min(1),
  role: z.string().min(1),
  avatar: z.string().min(1),
});

export const TestimonialsArraySchema = z.array(TestimonialSchema);

export type Testimonial = z.infer<typeof TestimonialSchema>;
export type Testimonials = z.infer<typeof TestimonialsArraySchema>;
