import {
  ServicesArraySchema,
  ExperiencesArraySchema,
  PortfolioItemsArraySchema,
  TestimonialsArraySchema,
  SiteConfigSchema,
  type Services,
  type Experiences,
  type PortfolioItems,
  type Testimonials,
  type SiteConfig,
} from './schemas';
import { services as servicesData } from './content/services';
import { experiences as experiencesData } from './content/experiences';
import { portfolioItems as portfolioData } from './content/portfolio-items';
import { testimonials as testimonialsData } from './content/testimonials';
import { siteConfig as siteConfigData } from './content/site-config';

/**
 * Get validated services data
 */
export async function getServices(): Promise<Services> {
  const validated = ServicesArraySchema.parse(servicesData);
  return validated.sort((a, b) => a.order - b.order);
}

/**
 * Get validated experiences data
 */
export async function getExperiences(): Promise<Experiences> {
  const validated = ExperiencesArraySchema.parse(experiencesData);
  return validated.sort((a, b) => a.order - b.order);
}

/**
 * Get validated portfolio items data
 */
export async function getPortfolioItems(): Promise<PortfolioItems> {
  const validated = PortfolioItemsArraySchema.parse(portfolioData);
  return validated.sort((a, b) => a.order - b.order);
}

/**
 * Get validated testimonials data
 */
export async function getTestimonials(): Promise<Testimonials> {
  const validated = TestimonialsArraySchema.parse(testimonialsData);
  return validated;
}

/**
 * Get validated site configuration
 */
export async function getSiteConfig(): Promise<SiteConfig> {
  const validated = SiteConfigSchema.parse(siteConfigData);
  return validated;
}

// Re-export content for direct access
export { navigationLinks } from './content/navigation';
export { clientLogos } from './content/clients';

// Re-export types
export type { Services, Experiences, PortfolioItems, Testimonials, SiteConfig };
