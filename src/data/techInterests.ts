export type TechIconId =
  | 'python'
  | 'java'
  | 'javascript'
  | 'c'
  | 'cpp'
  | 'css'
  | 'html'
  | 'react'
  | 'nextjs'
  | 'nodejs'
  | 'sklearn'
  | 'mongodb'
  | 'postgresql'
  | 'firebase'
  | 'git'
  | 'github'
  | 'docker'
  | 'vscode'
  | 'figma'
  | 'linux'

export interface TechItem {
  id: TechIconId
  name: string
  note: string
}

export interface TechCategory {
  id: 'languages' | 'frameworks' | 'databases' | 'tools'
  title: string
  icon: 'code' | 'atom' | 'database' | 'wrench'
  items: TechItem[]
}

export interface ExploringItem {
  id: string
  title: string
  icon: 'sparkles' | 'infinity' | 'layers' | 'cloud' | 'chart' | 'cpu'
  note: string
}

export interface BeyondTechItem {
  id: 'anime' | 'marvel' | 'harry-potter' | 'fitness' | 'music'
  title: string
  subtitle?: string
  imageSrc?: string
  description: string
}

export const TECH_HERO = {
  eyebrow: 'MY TOOLKIT & PASSIONS',
  titlePrefix: 'Tech',
  titleAmp: '&',
  titleSuffix: 'Interests',
  subtitle:
    'The tools I use to build, the technologies I explore, and the things that keep me curious and inspired beyond code.',
} as const

/**
 * Strictly grounded in the technologies specified by the user.
 */
export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    icon: 'code',
    items: [
      { id: 'python', name: 'Python', note: 'AI/ML workflows, scripting & backend' },
      { id: 'java', name: 'Java', note: 'Object-oriented programming & DSA' },
      { id: 'javascript', name: 'JavaScript', note: 'Interactive web & full-stack apps' },
      { id: 'c', name: 'C', note: 'Core systems & foundational programming' },
      { id: 'cpp', name: 'C++', note: 'Performance-critical logic & algorithms' },
      { id: 'css', name: 'CSS', note: 'Modern layouts, animations & styling' },
      { id: 'html', name: 'HTML', note: 'Semantic web document structure' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    icon: 'atom',
    items: [
      { id: 'react', name: 'React', note: 'Component-driven user interfaces' },
      { id: 'nextjs', name: 'Next.js', note: 'Full-stack React web applications' },
      { id: 'nodejs', name: 'Node.js', note: 'Server-side JavaScript runtime' },
      { id: 'sklearn', name: 'Scikit-learn', note: 'Classical machine learning models' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Cloud',
    icon: 'database',
    items: [
      { id: 'mongodb', name: 'MongoDB', note: 'Document-oriented NoSQL database' },
      { id: 'postgresql', name: 'PostgreSQL', note: 'Relational SQL database' },
      { id: 'firebase', name: 'Firebase', note: 'Realtime cloud backend & hosting' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: 'wrench',
    items: [
      { id: 'git', name: 'Git', note: 'Distributed version control' },
      { id: 'github', name: 'GitHub', note: 'Code collaboration & repositories' },
      { id: 'docker', name: 'Docker', note: 'Containerized environments' },
      { id: 'vscode', name: 'VS Code', note: 'Primary code editor & workspace' },
      { id: 'figma', name: 'Figma', note: 'UI prototyping & design systems' },
      { id: 'linux', name: 'Linux', note: 'Command-line & OS environment' },
    ],
  },
]

export const CURRENTLY_EXPLORING: ExploringItem[] = [
  {
    id: 'gen-ai',
    title: 'Generative AI',
    icon: 'sparkles',
    note: 'Exploring LLMs, prompting workflows, and applied generative systems.',
  },
  {
    id: 'mlops',
    title: 'MLOps',
    icon: 'infinity',
    note: 'Learning reproducible training, deployment, and model lifecycle pipelines.',
  },
  {
    id: 'system-design',
    title: 'System Design',
    icon: 'layers',
    note: 'Studying scalable architecture, data flow, and service reliability.',
  },
  {
    id: 'devops',
    title: 'DevOps',
    icon: 'cloud',
    note: 'Automating builds, containers, and continuous delivery workflows.',
  },
  {
    id: 'big-data',
    title: 'Big Data',
    icon: 'chart',
    note: 'Exploring large-scale data processing and analytics patterns.',
  },
  {
    id: 'iot-embedded',
    title: 'IoT / Embedded Systems',
    icon: 'cpu',
    note: 'Connecting hardware sensors with intelligent software.',
  },
]

export const BEYOND_TECH_INTERESTS: BeyondTechItem[] = [
  {
    id: 'anime',
    title: 'Anime & Japanese Culture',
    description: 'Visual storytelling, atmospheric art direction, and Japanese aesthetics.',
  },
  {
    id: 'marvel',
    title: 'Marvel',
    subtitle: '(Iron Man, Spider-Man)',
    description: 'Inspired by engineering creativity, resilience, and iconic character arcs.',
  },
  {
    id: 'harry-potter',
    title: 'Harry Potter',
    description: 'World-building, mystery, and timeless fantasy storytelling.',
  },
  {
    id: 'fitness',
    title: 'Fitness & Gym',
    description: 'Consistency, strength training, and mental clarity outside the screen.',
  },
  {
    id: 'music',
    title: 'Music',
    subtitle: '(Spotify)',
    description: 'Playlists for deep focus sessions, late-night builds, and unwinding.',
  },
]
