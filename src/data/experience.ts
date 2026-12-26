export interface TimelineMarker {
  id: string
  year: string
  label: string
  linkedExperienceId?: string
}

export interface ExperienceItem {
  id: string
  badge: 'google' | 'iste' | 'codastra' | 'antratech'
  role: string
  organization: string
  period: string
  isActive?: boolean
  summary: string
  tags?: string[]
  highlights: string[]
  timelineId: string
}

export interface CredentialItem {
  id: string
  icon: 'briefcase' | 'code' | 'chart' | 'spark'
  title: string
  subtitle: string
  type: 'Internship' | 'Certificate'
  detail: string
}

export interface KeyAchievementItem {
  id: string
  icon: 'trophy' | 'gem' | 'ribbon'
  title: string
  subtitle: string
  detail: string
}

export const EXPERIENCE_HEADER = {
  eyebrow: 'MY JOURNEY',
  titlePrefix: 'Exper',
  titleAccent: 'ience.',
  subtitle:
    'A timeline of my leadership roles, internships, and key milestones that shaped my journey in tech.',
} as const

export const TIMELINE_MARKERS: TimelineMarker[] = [
  { id: '2026', year: '2026', label: 'Present', linkedExperienceId: 'gsa' },
  { id: '2025', year: '2025', label: 'Leadership', linkedExperienceId: 'iste' },
  { id: '2024', year: '2024', label: 'Internships', linkedExperienceId: 'codastra' },
  { id: '2023', year: '2023', label: 'Beginnings', linkedExperienceId: 'antratech' },
]

/**
 * Strictly grounded in the user's provided roles, dates, and descriptions.
 */
export const EXPERIENCE_ROLES: ExperienceItem[] = [
  {
    id: 'gsa',
    badge: 'google',
    role: 'Google Student Ambassador',
    organization: 'Google for Developers',
    period: 'Semester 2 (2026)',
    isActive: true,
    summary:
      'Selected again for the Google Student Ambassador Program. Organized AI events, Prompt Night, and community activities with Google Gemini.',
    tags: ['Community', 'AI/ML', 'Event Leadership'],
    highlights: [
      'Selected again for the Google Student Ambassador Program (Semester 2, 2026).',
      'Organized AI events, Prompt Night, and hands-on community activities with Google Gemini.',
      'Reached Platinum / Sapphire Tier recognition in the Google Student Ambassador Program.',
    ],
    timelineId: '2026',
  },
  {
    id: 'iste',
    badge: 'iste',
    role: 'Technical Head',
    organization: 'ISTE Student Chapter, RCPCOEP',
    period: '2025 – Present',
    summary: 'Leading technical initiatives, workshops and student activities.',
    tags: ['Technical Leadership', 'Workshops'],
    highlights: [
      'Serving as Technical Head for the ISTE Student Chapter at RCPCOEP, Shirpur.',
      'Coordinating technical workshops, coding sessions, and student-led initiatives.',
    ],
    timelineId: '2025',
  },
  {
    id: 'codastra',
    badge: 'codastra',
    role: 'Vice Chairperson',
    organization: 'CodAstra Programming Club',
    period: '(Earlier Role)',
    summary: 'Helped grow the coding community and organized technical events.',
    tags: ['Programming Club', 'Community'],
    highlights: [
      'Served as Vice Chairperson at CodAstra Programming Club.',
      'Helped grow the campus coding community and organized technical events.',
    ],
    timelineId: '2024',
  },
  {
    id: 'antratech',
    badge: 'antratech',
    role: 'Core Team Member',
    organization: 'Antratech Hackathon Management Club',
    period: 'Since 2025',
    summary: 'Part of the technical leadership team for Antratech 3.0.',
    tags: ['Hackathon Ops', 'Antratech 3.0'],
    highlights: [
      'Core Team Member at Antratech Hackathon Management Club since 2025.',
      'Part of the technical leadership team supporting Antratech 3.0.',
    ],
    timelineId: '2023',
  },
]

export const INTERNSHIPS_AND_CERTS: CredentialItem[] = [
  {
    id: 'skillcraft',
    icon: 'briefcase',
    title: 'SkillCraft Technology',
    subtitle: 'Internship',
    type: 'Internship',
    detail: 'Completed hands-on internship at SkillCraft Technology.',
  },
  {
    id: 'codesoft',
    icon: 'code',
    title: 'Codesoft',
    subtitle: 'Internship',
    type: 'Internship',
    detail: 'Completed software development internship with Codesoft.',
  },
  {
    id: 'letsupgrade',
    icon: 'chart',
    title: 'LetsUpgrade',
    subtitle: '(Excel)',
    type: 'Certificate',
    detail: 'Earned LetsUpgrade certification in Microsoft Excel.',
  },
  {
    id: 'ai-course',
    icon: 'spark',
    title: 'AI Course',
    subtitle: 'Certificate',
    type: 'Certificate',
    detail: 'Completed Artificial Intelligence Course Certificate.',
  },
]

export const KEY_ACHIEVEMENTS: KeyAchievementItem[] = [
  {
    id: 'sih-2nd',
    icon: 'trophy',
    title: '2nd Prize Winner',
    subtitle: 'Smart India Hackathon (SIH)',
    detail:
      'Awarded 2nd Prize at the Smart India Hackathon (SIH) for building Velquix (SIH26006).',
  },
  {
    id: 'gsap-tier',
    icon: 'gem',
    title: 'Platinum / Sapphire Tier',
    subtitle: 'Google Student Ambassador Program (GSAP)',
    detail:
      'Achieved Platinum / Sapphire Tier recognition in the Google Student Ambassador Program.',
  },
  {
    id: 'prompt-night',
    icon: 'ribbon',
    title: 'Hosted Prompt Night',
    subtitle: 'A Google Gemini community event',
    detail:
      'Organized and hosted Prompt Night, a Google Gemini community event.',
  },
]
