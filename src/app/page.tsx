import { Header, Footer } from '@/components/layout';
import {
  Hero,
  About,
  Services,
  Experience,
  Portfolio,
  Testimonial,
  CTA,
} from '@/components/sections';
import { getServices, getExperiences, getPortfolioItems, getTestimonials } from '@/data';

/**
 * Home page - Server Component
 *
 * Fetches all data at build time and renders the portfolio sections.
 */
export default async function HomePage() {
  // Fetch all data in parallel
  const [services, experiences, portfolioItems, testimonials] = await Promise.all([
    getServices(),
    getExperiences(),
    getPortfolioItems(),
    getTestimonials(),
  ]);

  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Services items={services} />
        <Experience items={experiences} />
        <Portfolio items={portfolioItems} />
        <Testimonial items={testimonials} />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
