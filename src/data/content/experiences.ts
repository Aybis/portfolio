import type { Experiences } from '../schemas';

export const experiences: Experiences = [
  {
    id: 'enterprise-corp',
    title: 'Senior Data Operations Lead',
    company: 'Enterprise Corp',
    description:
      'Leading enterprise-wide data platform initiatives, managing cross-functional teams, and driving digital transformation across multiple business units.',
    startYear: 2023,
    endYear: null,
    order: 1,
  },
  {
    id: 'techventures',
    title: 'Data Platform Architect',
    company: 'TechVentures',
    description:
      'Designed and implemented scalable data infrastructure supporting real-time analytics and machine learning workloads for Fortune 500 clients.',
    startYear: 2021,
    endYear: 2023,
    order: 2,
  },
  {
    id: 'dataflow-inc',
    title: 'Senior Data Engineer',
    company: 'DataFlow Inc',
    description:
      'Built ETL pipelines and data warehousing solutions handling petabyte-scale datasets with 99.9% uptime SLA.',
    startYear: 2019,
    endYear: 2021,
    order: 3,
  },
  {
    id: 'innosoft',
    title: 'Data Engineer',
    company: 'InnoSoft',
    description:
      'Developed data integration solutions and automated reporting systems for enterprise clients across various industries.',
    startYear: 2017,
    endYear: 2019,
    order: 4,
  },
];
