export type Project = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  type: 'lovable' | 'github';
  link: string;
  featured?: boolean;
  imageUrl?: string;
};

export const projects: Project[] = [
  {
    id: 'talent-track',
    title: 'Talent Track',
    description: 'A full-scale CRM architecture tailored specifically for executive search and consulting project management.',
    techStack: ['Lovable', 'React', 'Tailwind', 'Database UI'],
    type: 'lovable',
    link: 'https://talent-tracked.lovable.app/',
    featured: true, // This will make it span col-span-2 and row-span-2 in your Bento Grid
  },
  {
    id: 'geo-intel',
    title: 'GeoIntel Terminal',
    description: 'Analyst intelligence dashboard tracking macro levers of global power. Built via Perplexity Computer. (Note: Awaiting further LLM/API execution).',
    techStack: ['Perplexity', 'Python/Local', 'Data Viz'],
    type: 'github',
    link: 'https://www.perplexity.ai/computer/a/geo-intel-terminal-nRurEubwSaK7w3Shl1adNg',
    featured: false,
  },
  {
    id: 'middle',
    title: 'Middle',
    description: 'A minimalist task management interface for focused work sessions. Distraction-free productivity with elegant time tracking.',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind'],
    type: 'lovable',
    link: 'https://middle-app.lovable.app/',
    featured: false,
  },
  {
    id: 'caseiq-mentor',
    title: 'CaseIQ Mentor',
    description: 'AI-powered case interview preparation platform with structured feedback and progress tracking for consulting candidates.',
    techStack: ['Lovable', 'React', 'AI Integration', 'Education'],
    type: 'lovable',
    link: 'https://caseiq-mentor.lovable.app/login',
    featured: false,
  },
  {
    id: 'kits-servicing',
    title: 'Kits Beach Servicing',
    description: 'Operational dashboard managing workflow and logistics for a local Snowsports equipment servicing business.',
    techStack: ['Lovable', 'React', 'Workflow'],
    type: 'lovable',
    link: 'https://kitsservice.lovable.app/dashboard',
    featured: false,
  },
];
