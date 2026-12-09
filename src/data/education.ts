export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  highlights: string[];
}

export const educationList: EducationItem[] = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Dev Bhoomi Uttarakhand University',
    location: 'Dehradun',
    period: '2025–2027',
    status: 'Pursuing, 3rd Semester',
    highlights: [
      'Focusing on Data Analytics, Database Management Systems, Python Programming, and Business Intelligence workflows.',
      'Applying academic foundations directly in end-to-end analytical tooling such as InsightFlow.',
    ],
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'KCMT',
    location: 'Bareilly',
    period: '2022–2025',
    status: 'Completed',
    highlights: [
      'Built strong fundamentals in computer science, SQL databases, programming logic, and software engineering.',
    ],
  },
];
