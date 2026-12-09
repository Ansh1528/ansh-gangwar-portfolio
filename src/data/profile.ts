export interface NavItem {
  id: string;
  label: string;
}

export interface AboutPillar {
  title: string;
  subtitle: string;
  description: string;
  iconKey: 'analysis' | 'bi' | 'visualization' | 'problemSolving';
}

export interface PipelineStage {
  step: string;
  title: string;
  detail: string;
  tools: string;
}

export const profileConfig = {
  name: 'Ansh Gangwar',
  monogram: 'AG',
  professionalTitle: 'Data Analyst',
  educationSummary: 'Master of Computer Applications (Pursuing)',
  email: 'gangwaransh88@gmail.com',
  github: 'https://github.com/Ansh1528',
  linkedin: 'https://www.linkedin.com/in/anshgangwar1402/',
  location: 'India',
  summary:
    'Results-driven Data Analyst and MCA student with hands-on internship experience in SQL, Python, Excel, and Power BI. Skilled in data cleaning, exploratory data analysis, KPI reporting, and interactive dashboard development. Passionate about transforming raw datasets into actionable business insights that support data-driven decision-making.',

  hero: {
    greeting: "HELLO, I'M",
    name: 'Ansh Gangwar',
    rotatingTitles: [
      'Data Analyst',
      'Business Intelligence Enthusiast',
      'Data Visualization Specialist',
      'MCA Student',
    ],
    tagline: 'Transforming Raw Data Into Meaningful Insights.',
    description:
      'I turn complex datasets into clear visualizations, interactive dashboards, and actionable business insights using Python, SQL, Excel, and Power BI.',
  },

  assets: {
    /**
     * Place your actual headshot at public/images/ansh-headshot.jpg (or update this path).
     * Leave as-is until the image file is placed in public/images/; the UI handles missing files gracefully.
     */
    headshotPath: '/images/ansh-headshot.jpg',
    headshotAlt: 'Portrait of Ansh Gangwar, Data Analyst and MCA Student',
    /**
     * Place your actual PDF resume at public/resume/Ansh-Gangwar-Resume.pdf
     */
    resumePdfPath: '/resume/Ansh-Gangwar-Resume.pdf',
    resumeFileName: 'Ansh-Gangwar-Resume.pdf',
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ] satisfies NavItem[],

  about: {
    heading: 'Behind the Data',
    content:
      'I am Ansh Gangwar, a Data Analyst and MCA student passionate about discovering meaningful patterns in complex datasets. My expertise includes data cleaning, exploratory data analysis, business intelligence, dashboard development, and KPI reporting. I enjoy combining analytical thinking with technology to solve real-world business problems.',
    pillars: [
      {
        title: 'Data Analysis',
        subtitle: 'Cleaning & EDA',
        description:
          'Structuring messy datasets, validating anomalies, and uncovering distributions and correlations with Python and SQL.',
        iconKey: 'analysis',
      },
      {
        title: 'Business Intelligence',
        subtitle: 'KPI Architecture',
        description:
          'Translating operational business questions into well-defined metrics, repeatable reporting queries, and decision models.',
        iconKey: 'bi',
      },
      {
        title: 'Data Visualization',
        subtitle: 'Interactive Dashboards',
        description:
          'Designing uncluttered Power BI, Excel, and Matplotlib views that surface trends and comparisons at a glance.',
        iconKey: 'visualization',
      },
      {
        title: 'Analytical Problem Solving',
        subtitle: 'Root-Cause Thinking',
        description:
          'Breaking ambiguous challenges into testable hypotheses, structured aggregations, and clear stakeholder takeaways.',
        iconKey: 'problemSolving',
      },
    ] satisfies AboutPillar[],
    pipeline: [
      {
        step: '01',
        title: 'Raw Data',
        detail: 'CSV, Excel, JSON & relational tables',
        tools: 'SQL / File Ingestion',
      },
      {
        step: '02',
        title: 'Data Cleaning',
        detail: 'Deduplication, null handling & schema typing',
        tools: 'Python · Pandas',
      },
      {
        step: '03',
        title: 'Analysis',
        detail: 'EDA, aggregations & statistical profiling',
        tools: 'NumPy · DuckDB · SQL',
      },
      {
        step: '04',
        title: 'Visualization',
        detail: 'KPI cards, trend views & cross-filtered charts',
        tools: 'Power BI · Matplotlib',
      },
      {
        step: '05',
        title: 'Business Insights',
        detail: 'Actionable reports & executive decisions',
        tools: 'Stakeholder Reporting',
      },
    ] satisfies PipelineStage[],
  },

  contact: {
    heading: "Let's Turn Data Into Impact",
    supportingText:
      "I'm interested in Data Analyst internships, entry-level opportunities, and collaborative analytics projects.",
  },

  footer: {
    tagline: 'Designed with Creativity. Driven by Data.',
  },
} as const;
