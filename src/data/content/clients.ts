export const clientLogos = [
  { name: 'Google Cloud', id: 'google-cloud' },
  { name: 'Cloudera', id: 'cloudera' },
  { name: 'SAP', id: 'sap' },
  { name: 'BigQuery', id: 'bigquery' },
  { name: 'Power BI', id: 'powerbi' },
  { name: 'Datadog', id: 'datadog' },
] as const;

export type ClientLogo = (typeof clientLogos)[number];
