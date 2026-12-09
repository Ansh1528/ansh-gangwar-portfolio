export type SkillCategoryId =
  | 'all'
  | 'programming'
  | 'databases'
  | 'visualization'
  | 'pythonLibraries'
  | 'analytical'
  | 'tools'
  | 'projectTech';

export type TechIconKey =
  | 'python'
  | 'sql'
  | 'mysql'
  | 'sqlite'
  | 'duckdb'
  | 'powerbi'
  | 'excel'
  | 'matplotlib'
  | 'pandas'
  | 'numpy'
  | 'jupyter'
  | 'git'
  | 'github'
  | 'react'
  | 'typescript'
  | 'fastapi'
  | 'cleaning'
  | 'profiling'
  | 'eda'
  | 'kpi'
  | 'bi'
  | 'dashboard'
  | 'dataviz';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategoryId, 'all'>;
  categoryLabel: string;
  iconKey: TechIconKey;
  tooltip: string;
  accentColor: string;
}

export interface SkillCategoryFilter {
  id: SkillCategoryId;
  label: string;
}

export const skillCategoryFilters: SkillCategoryFilter[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'programming', label: 'Programming' },
  { id: 'databases', label: 'Databases' },
  { id: 'visualization', label: 'Visualization & BI' },
  { id: 'pythonLibraries', label: 'Python Libraries' },
  { id: 'analytical', label: 'Analytical Skills' },
  { id: 'tools', label: 'Development Tools' },
  { id: 'projectTech', label: 'Project Technologies' },
];

export const skillsList: SkillItem[] = [
  // Programming
  {
    id: 'python',
    name: 'Python',
    category: 'programming',
    categoryLabel: 'Programming',
    iconKey: 'python',
    tooltip: 'Data preprocessing, automation scripts, exploratory data analysis, and backend analytics pipelines.',
    accentColor: '#38BDF8',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'programming',
    categoryLabel: 'Programming',
    iconKey: 'sql',
    tooltip: 'Complex joins, CTEs, window functions, aggregations, and structured business KPI querying.',
    accentColor: '#22D3EE',
  },

  // Databases
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'databases',
    categoryLabel: 'Databases',
    iconKey: 'mysql',
    tooltip: 'Relational database querying, schema normalization, and transactional data extraction.',
    accentColor: '#38BDF8',
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    category: 'databases',
    categoryLabel: 'Databases',
    iconKey: 'sqlite',
    tooltip: 'Lightweight embedded persistence for metadata, query histories, and local analytical apps.',
    accentColor: '#60A5FA',
  },
  {
    id: 'duckdb',
    name: 'DuckDB',
    category: 'databases',
    categoryLabel: 'Databases',
    iconKey: 'duckdb',
    tooltip: 'High-speed in-process analytical SQL queries directly over CSV, Excel, and tabular datasets.',
    accentColor: '#FACC15',
  },

  // Data Visualization and BI
  {
    id: 'powerbi',
    name: 'Power BI',
    category: 'visualization',
    categoryLabel: 'Data Visualization & BI',
    iconKey: 'powerbi',
    tooltip: 'Interactive executive dashboards, data modeling, slicers, and KPI reporting.',
    accentColor: '#F59E0B',
  },
  {
    id: 'excel',
    name: 'Microsoft Excel',
    category: 'visualization',
    categoryLabel: 'Data Visualization & BI',
    iconKey: 'excel',
    tooltip: 'Pivot tables, lookup formulas, conditional formatting, data cleaning, and automated reporting workbooks.',
    accentColor: '#10B981',
  },
  {
    id: 'matplotlib-viz',
    name: 'Matplotlib',
    category: 'visualization',
    categoryLabel: 'Data Visualization & BI',
    iconKey: 'matplotlib',
    tooltip: 'Publication-ready distributions, time-series plots, correlation heatmaps, and analytical charts.',
    accentColor: '#38BDF8',
  },

  // Python Libraries
  {
    id: 'pandas',
    name: 'Pandas',
    category: 'pythonLibraries',
    categoryLabel: 'Python Libraries',
    iconKey: 'pandas',
    tooltip: 'DataFrame wrangling, missing-value imputation, groupby aggregations, and dataset profiling.',
    accentColor: '#8B5CF6',
  },
  {
    id: 'numpy',
    name: 'NumPy',
    category: 'pythonLibraries',
    categoryLabel: 'Python Libraries',
    iconKey: 'numpy',
    tooltip: 'Vectorized numerical computations, statistical transformations, and outlier scoring.',
    accentColor: '#38BDF8',
  },
  {
    id: 'matplotlib-lib',
    name: 'Matplotlib',
    category: 'pythonLibraries',
    categoryLabel: 'Python Libraries',
    iconKey: 'matplotlib',
    tooltip: 'Programmatic visual exploration and report figure generation inside Python workflows.',
    accentColor: '#22D3EE',
  },

  // Analytical Skills
  {
    id: 'data-cleaning',
    name: 'Data Cleaning',
    category: 'analytical',
    categoryLabel: 'Analytical Skills',
    iconKey: 'cleaning',
    tooltip: 'Standardizing formats, resolving duplicates, handling nulls, and ensuring dataset integrity.',
    accentColor: '#22D3EE',
  },
  {
    id: 'data-profiling',
    name: 'Data Profiling',
    category: 'analytical',
    categoryLabel: 'Analytical Skills',
    iconKey: 'profiling',
    tooltip: 'Inspecting column cardinality, type distributions, missingness rates, and summary statistics.',
    accentColor: '#38BDF8',
  },
  {
    id: 'eda',
    name: 'Exploratory Data Analysis',
    category: 'analytical',
    categoryLabel: 'Analytical Skills',
    iconKey: 'eda',
    tooltip: 'Uncovering trends, seasonality, segment patterns, and relationships prior to reporting.',
    accentColor: '#8B5CF6',
  },
  {
    id: 'kpi-reporting',
    name: 'KPI Reporting',
    category: 'analytical',
    categoryLabel: 'Analytical Skills',
    iconKey: 'kpi',
    tooltip: 'Defining and tracking business-aligned performance indicators with clear variance context.',
    accentColor: '#38BDF8',
  },
  {
    id: 'business-intelligence',
    name: 'Business Intelligence',
    category: 'analytical',
    categoryLabel: 'Analytical Skills',
    iconKey: 'bi',
    tooltip: 'Connecting structured datasets to operational and strategic decision-making.',
    accentColor: '#22D3EE',
  },
  {
    id: 'dashboard-dev',
    name: 'Dashboard Development',
    category: 'analytical',
    categoryLabel: 'Analytical Skills',
    iconKey: 'dashboard',
    tooltip: 'Building cross-filtered, responsive analytical views tailored for non-technical stakeholders.',
    accentColor: '#8B5CF6',
  },
  {
    id: 'data-visualization',
    name: 'Data Visualization',
    category: 'analytical',
    categoryLabel: 'Analytical Skills',
    iconKey: 'dataviz',
    tooltip: 'Choosing accurate encodings and visual hierarchies so insights are understood immediately.',
    accentColor: '#38BDF8',
  },

  // Development Tools
  {
    id: 'jupyter',
    name: 'Jupyter Notebook',
    category: 'tools',
    categoryLabel: 'Development Tools',
    iconKey: 'jupyter',
    tooltip: 'Reproducible exploratory notebooks combining Python code, outputs, and analytical narrative.',
    accentColor: '#F97316',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    categoryLabel: 'Development Tools',
    iconKey: 'git',
    tooltip: 'Version-controlled workflows for analytical scripts, SQL models, and application builds.',
    accentColor: '#FB7185',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tools',
    categoryLabel: 'Development Tools',
    iconKey: 'github',
    tooltip: 'Repository management, documentation, and collaborative project delivery.',
    accentColor: '#94A3B8',
  },

  // Project Technologies
  {
    id: 'react',
    name: 'React',
    category: 'projectTech',
    categoryLabel: 'Project Technologies',
    iconKey: 'react',
    tooltip: 'Interactive frontend architecture for analytics dashboards and BI web platforms.',
    accentColor: '#38BDF8',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'projectTech',
    categoryLabel: 'Project Technologies',
    iconKey: 'typescript',
    tooltip: 'Type-safe frontend data contracts for charts, filters, and API payloads.',
    accentColor: '#60A5FA',
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'projectTech',
    categoryLabel: 'Project Technologies',
    iconKey: 'fastapi',
    tooltip: 'High-performance Python API layer powering dataset ingestion, DuckDB queries, and report exports.',
    accentColor: '#22D3EE',
  },
];

export const orbitTechnologies = [
  { name: 'Python', short: 'PY', color: '#38BDF8' },
  { name: 'SQL', short: 'SQL', color: '#22D3EE' },
  { name: 'Power BI', short: 'PBI', color: '#F59E0B' },
  { name: 'Excel', short: 'XLS', color: '#10B981' },
  { name: 'Pandas', short: 'PD', color: '#8B5CF6' },
  { name: 'DuckDB', short: 'DDB', color: '#FACC15' },
  { name: 'FastAPI', short: 'API', color: '#22D3EE' },
  { name: 'React', short: 'TSX', color: '#38BDF8' },
] as const;
