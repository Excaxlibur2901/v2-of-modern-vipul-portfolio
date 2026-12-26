export type SectionId =
  | 'home'
  | 'about'
  | 'projects'
  | 'experience'
  | 'tech-interests'
  | 'contact'

export interface NavItem {
  id: SectionId
  number: string
  label: string
  subtitle: string
  path: string
  previewLight: string
  previewDark: string
}

export interface ProfileDetail {
  id: string
  icon: 'education' | 'institution' | 'location'
  label: string
}

export interface AchievementItem {
  id: string
  icon: 'calendar' | 'layers' | 'users' | 'trophy'
  value: string
  numericTarget?: number
  suffix?: string
  label: string
  detailTitle: string
  detailText: string
  ctaLabel?: string
  ctaTarget?: SectionId
}

export interface InterestItem {
  id: string
  icon: 'trekking' | 'fitness' | 'movies' | 'reading' | 'chai' | 'gaming'
  label: string
  caption: string
}

export interface NextChapterItem {
  id: SectionId
  index: string
  title: string
  subtitle: string
  status: string
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    number: '01',
    label: 'Home',
    subtitle: 'Sahyadri Horizon & Prologue',
    path: '#home',
    previewLight: '/images/about/fort-ivory.png',
    previewDark: '/images/about/sahyadri-fort-bg.jpg',
  },
  {
    id: 'about',
    number: '02',
    label: 'About',
    subtitle: 'Identity, Roots & Milestones',
    path: '#about',
    previewLight: '/images/profile/vipul-portrait.png',
    previewDark: '/images/profile/vipul-portrait.png',
  },
  {
    id: 'projects',
    number: '03',
    label: 'Projects',
    subtitle: 'Velquix & Real-World Builds',
    path: '#projects',
    previewLight: '/images/projects/drone-swarm.jpg',
    previewDark: '/images/projects/drone-swarm.jpg',
  },
  {
    id: 'experience',
    number: '04',
    label: 'Experience',
    subtitle: 'Leadership, Internships & Impact',
    path: '#experience',
    previewLight: '/images/projects/campus-flow.jpg',
    previewDark: '/images/projects/campus-flow.jpg',
  },
  {
    id: 'tech-interests',
    number: '05',
    label: 'Tech & Interests',
    subtitle: 'Toolkit, Curiosity & Beyond Code',
    path: '#tech-interests',
    previewLight: '/images/interests/anime.jpg',
    previewDark: '/images/interests/anime.jpg',
  },
  {
    id: 'contact',
    number: '06',
    label: 'Contact',
    subtitle: 'Conversations & Collaborations',
    path: '#contact',
    previewLight: '/images/about/sahyadri-ivory.png',
    previewDark: '/images/about/sahyadri-mountains-bottom.jpg',
  },
]

export const ABOUT_CONTENT = {
  eyebrow: 'ABOUT ME',
  firstName: 'Vipul',
  lastName: 'Ahirrao',
  bio: 'A B.Tech Artificial Intelligence & Machine Learning student passionate about building impactful software, exploring AI, and turning ideas into real-world solutions.',
  portraitSrc: '/images/profile/vipul-portrait.png',
  portraitAlt: 'Portrait of Vipul Ahirrao standing with hands in pockets',
  fortBgLightSrc: '/images/about/fort-ivory.png',
  fortBgDarkSrc: '/images/about/sahyadri-fort-bg.jpg',
  sunDiscSrc: '/images/about/saffron-brush-disc.png',
  brushArcSrc: '/images/about/saffron-brush-arc.png',
  mountainsLightSrc: '/images/about/sahyadri-ivory.png',
  mountainsDarkSrc: '/images/about/sahyadri-mountains-bottom.jpg',
  maharashtraMarkLightSrc: '/images/about/maharashtra-ivory-mark.png',
  maharashtraMarkDarkSrc: '/images/about/maharashtra-fort-mark.png',
} as const

export const PROFILE_DETAILS: ProfileDetail[] = [
  {
    id: 'education',
    icon: 'education',
    label: 'B.Tech AIML (TY)',
  },
  {
    id: 'institution',
    icon: 'institution',
    label: 'RCPCOEP, Shirpur',
  },
  {
    id: 'location',
    icon: 'location',
    label: 'Parola, Jalgaon, Maharashtra',
  },
]

/**
 * Strictly grounded in the facts provided in the user's design reference.
 * Zero invented dates, project titles, or leadership role names.
 */
export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'years-in-tech',
    icon: 'calendar',
    value: '3+',
    numericTarget: 3,
    suffix: '+',
    label: 'Years in Tech',
    detailTitle: 'Years in Tech',
    detailText:
      'Building foundations across software development, artificial intelligence, and machine learning while pursuing B.Tech AIML (TY).',
    ctaLabel: 'View Experience',
    ctaTarget: 'experience',
  },
  {
    id: 'projects',
    icon: 'layers',
    value: '5+',
    numericTarget: 5,
    suffix: '+',
    label: 'Projects',
    detailTitle: 'Projects Built',
    detailText:
      'Focused on turning ideas into practical, real-world software solutions spanning AI and modern engineering.',
    ctaLabel: 'Explore Projects',
    ctaTarget: 'projects',
  },
  {
    id: 'leadership',
    icon: 'users',
    value: '3+',
    numericTarget: 3,
    suffix: '+',
    label: 'Leadership Roles',
    detailTitle: 'Leadership Roles',
    detailText:
      'Contributing across team coordination, collaborative engineering, and student-led initiatives at RCPCOEP, Shirpur.',
    ctaLabel: 'See Experience',
    ctaTarget: 'experience',
  },
  {
    id: 'sih',
    icon: 'trophy',
    value: '2nd Prize',
    label: 'Smart India Hackathon',
    detailTitle: 'Smart India Hackathon — 2nd Prize',
    detailText:
      'Awarded 2nd Prize at the Smart India Hackathon, reflecting hands-on problem solving under real-world constraints.',
    ctaLabel: 'Get in Touch',
    ctaTarget: 'contact',
  },
]

export const BEYOND_CODE: InterestItem[] = [
  {
    id: 'trekking',
    icon: 'trekking',
    label: 'Trekking',
    caption: 'Sahyadri fort trails & early ridges',
  },
  {
    id: 'fitness',
    icon: 'fitness',
    label: 'Fitness',
    caption: 'Discipline & daily consistency',
  },
  {
    id: 'movies',
    icon: 'movies',
    label: 'Movies',
    caption: 'Storytelling, framing & cinematography',
  },
  {
    id: 'reading',
    icon: 'reading',
    label: 'Reading',
    caption: 'Ideas, craft & perspective',
  },
  {
    id: 'chai',
    icon: 'chai',
    label: 'Chai',
    caption: 'Warm pauses & late-night builds',
  },
  {
    id: 'gaming',
    icon: 'gaming',
    label: 'Gaming',
    caption: 'Strategy, worlds & unwinding',
  },
]

export const NEXT_CHAPTERS: NextChapterItem[] = [
  {
    id: 'projects',
    index: '03',
    title: 'Projects',
    subtitle: 'Selected AI, ML, and software builds turning concepts into working systems.',
    status: 'Featured Work',
  },
  {
    id: 'experience',
    index: '04',
    title: 'Experience',
    subtitle: 'Leadership roles, hackathon milestones, and engineering growth.',
    status: 'Journey',
  },
  {
    id: 'contact',
    index: '06',
    title: 'Contact',
    subtitle: 'Open to thoughtful engineering collaborations and conversations.',
    status: 'Connect',
  },
]
