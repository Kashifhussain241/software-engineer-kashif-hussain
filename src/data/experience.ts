export interface ExperienceEntry {
  id: string;
  organization: string;
  website?: string;
  role: string;
  duration: string;
  technologies: string[];
  description: string;
  responsibilities: string[];
}

export const experiences: ExperienceEntry[] = [
  {
    id: 'evaluation-software-house',
    organization: 'Evaluation Software House',
    role: 'Web Developer Intern',
    duration: '8 weeks',
    technologies: ['React.js', 'JavaScript', 'Bootstrap', 'MySQL'],
    description:
      'Completed a university internship focused on web development tasks and frontend implementation.',
    responsibilities: [
      'Implemented responsive frontend components using React.js, JavaScript, and Bootstrap.',
      'Assisted with web development tasks and MySQL-backed application workflows.',
    ],
  },
  {
    id: 'technology-junction',
    organization: 'Technology Junction (NASTP), Rawalpindi',
    role: 'Software Engineer',
    duration: 'Jul 2026 – Present',
    technologies: [
      'React 18',
      'TypeScript',
      'ASP.NET Core',
      '.NET',
      'REST APIs',
      'Entity Framework Core',
      'SQL Server',
    ],
    description:
      'Building and maintaining full-stack web applications with React 18, TypeScript, ASP.NET Core, and .NET.',
    responsibilities: [
      'Build and maintain full-stack web applications with React 18, TypeScript, ASP.NET Core and .NET.',
      'Design and integrate REST APIs, using Entity Framework Core and SQL Server for data access and database design.',
      'Implement separate customer and admin portals with role-based access and authentication.',
      'Work with the team on feature delivery, testing, debugging and maintenance.',
    ],
  },
  {
    id: 'niaz-support',
    organization: 'Niaz Support',
    website: 'https://niazsupport.org/',
    role: 'IT Expert',
    duration: '[ADD VERIFIED DATES]',
    technologies: [],
    description: 'IT Expert role at Niaz Support.',
    responsibilities: ['[ADD VERIFIED RESPONSIBILITIES]'],
  },
];

