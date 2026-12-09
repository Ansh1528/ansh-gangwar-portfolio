export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  type: string;
  responsibilities: string[];
  technologies: string[];
}

export const experienceList: ExperienceItem[] = [
  {
    id: 'codealpha-intern',
    company: 'CodeAlpha',
    role: 'Data Analyst Intern',
    duration: 'July 2026',
    type: 'Internship',
    responsibilities: [
      'Performed data cleaning, preprocessing, and exploratory data analysis using Python, Pandas, and NumPy to identify patterns and trends.',
      'Applied SQL and Excel for data manipulation, aggregation, analysis, and business reporting.',
      'Created data visualizations using Matplotlib and prepared analytical reports to communicate actionable insights.',
    ],
    technologies: ['Python', 'SQL', 'Excel', 'Pandas', 'NumPy', 'Matplotlib'],
  },
];
