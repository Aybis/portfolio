import type { Services } from '../schemas';

export const services: Services = [
  {
    id: 'cloud-migration',
    title: 'Cloud Migration',
    description:
      'Strategic migration of enterprise data platforms from legacy systems to modern cloud infrastructure (GCP, AWS, Azure) with minimal disruption.',
    featured: false,
    order: 1,
  },
  {
    id: 'data-architecture',
    title: 'Data Architecture',
    description:
      'Designing scalable data ecosystems with robust governance frameworks, cost attribution models, and multi-tenant environments.',
    featured: false,
    order: 2,
  },
  {
    id: 'daas-platform',
    title: 'DaaS Platform Development',
    description:
      'End-to-end Data-as-a-Service solutions enabling self-service analytics for business analysts, data scientists, and ML engineers.',
    featured: true,
    order: 3,
  },
  {
    id: 'ai-platform',
    title: 'AI Platform Engineering',
    description:
      'Building intelligent applications with dual LLM systems, visual collaboration tools, and production-grade AI infrastructure.',
    featured: false,
    order: 4,
  },
];
