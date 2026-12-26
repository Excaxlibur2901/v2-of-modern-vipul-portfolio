export type ProjectCategory =
  | 'all'
  | 'ai-ml'
  | 'web'
  | 'systems'
  | 'research'
  | 'hackathon'

export interface FilterTab {
  id: ProjectCategory
  label: string
  icon: 'all' | 'ai-ml' | 'web' | 'systems' | 'research' | 'hackathon'
}

export interface ProjectItem {
  id: string
  title: string
  codeBadge?: string
  recognition?: {
    title: string
    subtitle: string
  }
  featured?: boolean
  summary: string
  detailOverview: string
  categories: Exclude<ProjectCategory, 'all'>[]
  tags: string[]
  imageSrc: string
  imageAlt: string
  githubUrl?: string
  highlights: string[]
}

export const PROJECTS_HEADER = {
  eyebrow: 'MY WORK',
  title: 'Projects',
  subtitle:
    'Real-world solutions, built with technology, passion and a problem-solving mindset.',
} as const

export const PROJECT_FILTERS: FilterTab[] = [
  { id: 'all', label: 'All Projects', icon: 'all' },
  { id: 'ai-ml', label: 'AI / ML', icon: 'ai-ml' },
  { id: 'web', label: 'Web Dev', icon: 'web' },
  { id: 'systems', label: 'Systems', icon: 'systems' },
  { id: 'research', label: 'Research', icon: 'research' },
  { id: 'hackathon', label: 'Hackathon', icon: 'hackathon' },
]

/**
 * Grounded strictly in the titles, descriptions, tags, and badges
 * visible in the Projects design reference. No fabricated metrics or claims.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'velquix',
    title: 'Velquix',
    codeBadge: 'SIH26006',
    recognition: {
      title: '2nd Prize',
      subtitle: 'SIH Hackathon',
    },
    featured: true,
    summary: 'Intelligent Freight Forecasting Model for Optimized Vessel Chartering.',
    detailOverview:
      'Built for Smart India Hackathon (SIH26006), Velquix pairs machine learning freight forecasting with full-stack maritime route analytics to support smarter vessel chartering decisions.',
    categories: ['ai-ml', 'web', 'hackathon'],
    tags: ['React', 'Node.js', 'Python', 'MongoDB', 'ML'],
    imageSrc: '/images/projects/velquix.jpg',
    imageAlt: 'Velquix maritime freight forecasting dashboard and container port view',
    highlights: [
      'Awarded 2nd Prize at Smart India Hackathon (Problem Statement SIH26006)',
      'Machine learning forecasting pipeline in Python paired with React analytics UI',
      'Full-stack Node.js and MongoDB architecture for maritime route insights',
    ],
  },
  {
    id: 'drone-swarm',
    title: 'Drone Swarm',
    summary: 'Coordinated multi-drone system for surveillance and disaster response.',
    detailOverview:
      'A multi-agent aerial coordination concept combining AI/ML decision workflows with IoT telemetry for synchronized surveillance and disaster response operations.',
    categories: ['ai-ml', 'systems', 'research'],
    tags: ['AI/ML', 'IoT'],
    imageSrc: '/images/projects/drone-swarm.jpg',
    imageAlt: 'Autonomous quadcopter drone flying over sunlit Sahyadri mountain ridges',
    highlights: [
      'Multi-drone coordination logic designed for surveillance and disaster response',
      'Integrates AI/ML intelligence with connected IoT sensor telemetry',
    ],
  },
  {
    id: 'hospital-opd',
    title: 'Hospital OPD',
    summary: 'Digital queue & wait time estimator for smarter OPD management.',
    detailOverview:
      'A web and machine learning platform built to organize outpatient department queues and estimate patient wait times for smoother clinical flow.',
    categories: ['ai-ml', 'web'],
    tags: ['Web', 'ML'],
    imageSrc: '/images/projects/hospital-opd.jpg',
    imageAlt: 'Modern sunlit hospital outpatient building',
    highlights: [
      'Digital outpatient queue tracking for organized patient flow',
      'Machine learning-driven wait time estimation integrated with a web interface',
    ],
  },
  {
    id: 'campus-flow',
    title: 'Campus Flow',
    summary: 'Campus management platform for events, clubs and student engagement.',
    detailOverview:
      'A structured web system designed to streamline campus events, student club coordination, and day-to-day student engagement workflows.',
    categories: ['web', 'systems'],
    tags: ['Web', 'System'],
    imageSrc: '/images/projects/campus-flow.jpg',
    imageAlt: 'Sunlit university campus courtyard and architecture',
    highlights: [
      'Centralized event scheduling and student club management',
      'Structured system design tailored for campus-wide engagement',
    ],
  },
  {
    id: 'certflow',
    title: 'CertFlow',
    summary: 'Automated certificate generation and distribution platform for events and workshops.',
    detailOverview:
      'An automated web workflow for generating, customizing, and distributing event and workshop certificates at scale with minimal manual effort.',
    categories: ['web', 'systems'],
    tags: ['Web', 'Automation'],
    imageSrc: '/images/projects/certflow.jpg',
    imageAlt: 'Laptop displaying automated digital certificate platform UI',
    highlights: [
      'End-to-end automated certificate generation pipeline',
      'Built for streamlined distribution across workshops and campus events',
    ],
  },
]
