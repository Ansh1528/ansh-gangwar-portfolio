export interface CertificationItem {
  id: string;
  title: string;
  organization: string;
  category: string;
  /** Place actual image inside public/certificates/ and set e.g. '/certificates/deloitte.png' */
  imagePath?: string;
  /** Only add when a real verification URL is available */
  verificationUrl?: string;
  /** Only add if an authentic credential ID exists */
  credentialId?: string;
  focusAreas: string[];
}

export const certificationsList: CertificationItem[] = [
  {
    id: 'deloitte-forage',
    title: 'Data Analytics Job Simulation',
    organization: 'Deloitte (Forage)',
    category: 'Job Simulation',
    focusAreas: ['Data Analysis', 'Forensic & Business Insights', 'Client Dashboarding'],
  },
  {
    id: 'tata-genai-forage',
    title: 'GenAI Powered Data Analytics Job Simulation',
    organization: 'Tata (Forage)',
    category: 'Job Simulation',
    focusAreas: ['Exploratory Data Analysis', 'AI-Assisted Analytics', 'Business Storytelling'],
  },
  {
    id: 'intro-data-analytics',
    title: 'Introduction to Data Analytics',
    organization: 'Data Analytics Coursework',
    category: 'Foundational Certification',
    focusAreas: ['Analytics Lifecycle', 'Data Cleaning', 'KPI & Visualization Principles'],
  },
];
