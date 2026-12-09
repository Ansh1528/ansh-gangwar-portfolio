export interface ArchitectureStep {
  label: string;
  sublabel: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectScreenshotSlot {
  title: string;
  caption: string;
  /** Populate with e.g. '/images/insightflow-dashboard.png' once available */
  imagePath?: string;
}

export interface ProjectCaseStudy {
  problemStatement: string;
  objectives: string[];
  proposedSolution: string;
  architectureDiagram: ArchitectureStep[];
  dataProcessingWorkflow: string[];
  technicalImplementation: string[];
  challengesAndSolutions: ProjectChallenge[];
  outcomes: string[];
  screenshots: ProjectScreenshotSlot[];
}

export interface ProjectItem {
  id: string;
  featured?: boolean;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  keyFeatures: string[];
  /** Add the real repository URL when ready (e.g. 'https://github.com/Ansh1528/insightflow') */
  githubRepoUrl?: string;
  /** Leave undefined/empty unless a real live deployment URL is available */
  liveDemoUrl?: string;
  caseStudy: ProjectCaseStudy;
}

export const projectsList: ProjectItem[] = [
  {
    id: 'insightflow',
    featured: true,
    title: 'InsightFlow',
    subtitle: 'Data Analytics & BI Platform',
    description:
      'An end-to-end analytics and business intelligence platform that transforms raw datasets into interactive dashboards, automated insights, and downloadable analytical reports.',
    techStack: ['Python', 'SQL', 'DuckDB', 'FastAPI', 'React', 'TypeScript', 'SQLite'],
    keyFeatures: [
      'CSV, Excel, and JSON file support',
      'Automated data profiling',
      'Automated data cleaning',
      'Exploratory data analysis',
      'KPI generation',
      'Six interactive chart types',
      'Dynamic cross-filtering',
      'Correlation analysis',
      'Anomaly detection',
      'Natural language-to-SQL querying',
      'Automated Excel report generation',
      'PDF report generation',
      'PowerPoint report generation',
    ],
    // Replace with the actual repository URL when published
    githubRepoUrl: '',
    // Keep empty until a real hosted demo URL is provided
    liveDemoUrl: '',
    caseStudy: {
      problemStatement:
        'Analysts and non-technical teams frequently receive raw CSV, Excel, or JSON files that require repetitive manual cleaning, schema profiling, exploratory charting, SQL slicing, and slide or workbook formatting before stakeholders can act on them.',
      objectives: [
        'Support seamless ingestion of multi-format raw datasets (CSV, Excel, JSON) with automated schema inference.',
        'Eliminate repetitive cleaning and exploratory boilerplate through automated profiling, cleaning, and EDA.',
        'Enable interactive multi-chart exploration with dynamic cross-filtering and KPI generation.',
        'Lower the barrier to ad-hoc querying via natural language-to-SQL over an embedded analytical engine.',
        'Produce stakeholder-ready exports in Excel, PDF, and PowerPoint directly from the session insights.',
      ],
      proposedSolution:
        'InsightFlow integrates a FastAPI Python processing backend with DuckDB for high-speed columnar analytical queries and SQLite for application metadata, paired with a React + TypeScript interactive BI dashboard supporting six visualization types, statistical diagnostics, NL-to-SQL querying, and automated multi-format report exports.',
      architectureDiagram: [
        { label: 'Data Upload', sublabel: 'CSV / Excel / JSON' },
        { label: 'FastAPI Backend', sublabel: 'Validation & API' },
        { label: 'Data Processing', sublabel: 'Cleaning & Profiling' },
        { label: 'DuckDB / SQLite', sublabel: 'OLAP & Metadata' },
        { label: 'Analytics Engine', sublabel: 'EDA, Corr & Anomalies' },
        { label: 'React Dashboard', sublabel: '6 Charts & Cross-Filter' },
        { label: 'Report Export', sublabel: 'Excel / PDF / PPTX' },
      ],
      dataProcessingWorkflow: [
        'Ingest uploaded CSV, Excel, or JSON files and infer column types, null patterns, and cardinality.',
        'Run automated data cleaning routines to standardize types, handle missing values, and normalize headers.',
        'Persist analytical tables into DuckDB while storing dataset metadata and session state in SQLite.',
        'Compute exploratory statistics, KPI summaries, pairwise correlations, and statistical anomaly flags.',
        'Serve filtered aggregations and natural language-translated SQL query results to the React frontend.',
        'Compile summary metrics, tables, and visual snapshots into downloadable Excel, PDF, and PowerPoint reports.',
      ],
      technicalImplementation: [
        'Backend API built with FastAPI and Python handling file parsing, profiling pipelines, statistical correlation computation, and anomaly detection routines.',
        'Analytical query layer powered by DuckDB for fast SQL aggregations alongside SQLite for structured workspace state.',
        'Natural language-to-SQL translation layer mapping user analytical questions against detected table schemas.',
        'Frontend engineered in React and TypeScript providing six interactive chart types, synchronized cross-filtering state, and KPI cards.',
        'Export pipeline generating structured Excel workbooks, formatted PDF summaries, and PowerPoint slide decks.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Handling inconsistent schemas, mixed data types, and missing entries across user-uploaded CSV, Excel, and JSON files.',
          solution:
            'Implemented a deterministic data profiling and cleaning stage prior to DuckDB registration so column types and null strategies remain consistent across downstream queries.',
        },
        {
          challenge: 'Keeping interactive dashboard cross-filtering responsive when slicing uploaded tabular datasets across multiple views.',
          solution:
            'Offloaded aggregation and filter pushdowns to DuckDB SQL queries via FastAPI endpoints instead of re-aggregating raw rows repeatedly in browser memory.',
        },
        {
          challenge: 'Bridging analytical exploration with executive deliverables without requiring manual copy-paste into office tools.',
          solution:
            'Built automated report export pipelines directly coupled to the computed KPIs, EDA summaries, and active visual outputs for Excel, PDF, and PowerPoint.',
        },
      ],
      outcomes: [
        'Unified file ingestion, automated cleaning, EDA, SQL querying, interactive dashboarding, and multi-format report export into one cohesive analytics platform.',
        'Demonstrates full-stack analytical engineering combining Python data workflows, DuckDB/SQLite storage, FastAPI services, and TypeScript visualization interfaces.',
        'Built a modular architecture ready for extending additional chart primitives, statistical checks, and report templates.',
      ],
      screenshots: [
        {
          title: 'Dataset Ingestion & Automated Profiling View',
          caption: 'Screenshot placeholder — supply actual application capture in public/images/ when available.',
        },
        {
          title: 'Interactive Cross-Filtered Dashboard & 6 Chart Views',
          caption: 'Screenshot placeholder — supply actual application capture in public/images/ when available.',
        },
        {
          title: 'Natural Language-to-SQL & Report Export Pipeline',
          caption: 'Screenshot placeholder — supply actual application capture in public/images/ when available.',
        },
      ],
    },
  },
];
