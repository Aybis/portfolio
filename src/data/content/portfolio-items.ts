import type { PortfolioItems } from '../schemas';

export const portfolioItems: PortfolioItems = [
  {
    id: 'maya-ai',
    title: 'Maya AI Platform',
    category: 'AI Visual Collaboration',
    tech: 'Next.js + FastAPI',
    image: '/images/portfolio/maya-ai.jpg',
    gridSpan: 'medium',
    order: 1,
  },
  {
    id: 'daas-platform',
    title: 'DaaS Migration Platform',
    category: 'Enterprise Data Platform',
    tech: 'GCP + dbt + Airflow',
    image: '/images/portfolio/daas-platform.jpg',
    gridSpan: 'large',
    order: 2,
  },
  {
    id: 'atlas',
    title: 'Atlas Knowledge Assistant',
    category: 'AI Knowledge Base',
    tech: 'LangChain + Pinecone',
    image: '/images/portfolio/atlas.jpg',
    gridSpan: 'small',
    order: 3,
  },
  {
    id: 'proci',
    title: 'Proci Procurement Dashboard',
    category: 'Business Intelligence',
    tech: 'Power BI + SQL Server',
    image: '/images/portfolio/proci.jpg',
    gridSpan: 'small',
    order: 4,
  },
  {
    id: 'sap-migration',
    title: 'SAP BW/4HANA Migration',
    category: 'Enterprise Migration',
    tech: 'SAP + BigQuery',
    image: '/images/portfolio/sap-migration.jpg',
    gridSpan: 'small',
    order: 5,
  },
];
