import { z } from 'zod';

export const SocialLinksSchema = z.object({
  linkedin: z.string().url().optional(),
  github: z.string().url().optional(),
  twitter: z.string().url().optional(),
  email: z.string().email(),
});

export const AuthorSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  email: z.string().email(),
  location: z.string().min(1),
  image: z.string().min(1),
});

export const SiteConfigSchema = z.object({
  name: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(10),
  url: z.string().url().optional(),
  author: AuthorSchema,
  social: SocialLinksSchema,
});

export type SocialLinks = z.infer<typeof SocialLinksSchema>;
export type Author = z.infer<typeof AuthorSchema>;
export type SiteConfig = z.infer<typeof SiteConfigSchema>;
