export type TransitionVariant = 'frame' | 'perspective' | 'horizon' | 'emerge'

export interface SectionTransitionConfig {
  id: 'about-to-projects' | 'projects-to-experience' | 'experience-to-tech' | 'tech-to-contact'
  eyebrow: string
  title: string
  scrollHint: string
  variant: TransitionVariant
  startScale: number
  startRadius: number
  endRadius: number
  scrollDistance: number
}

/**
 * Centralized configuration for all four scroll-driven section transitions.
 * Each boundary uses a distinct 3D entrance treatment while keeping the target
 * React section mounted only once.
 */
export const SECTION_TRANSITIONS: Record<
  SectionTransitionConfig['id'],
  SectionTransitionConfig
> = {
  'about-to-projects': {
    id: 'about-to-projects',
    eyebrow: 'Chapter 03 · Next',
    title: 'Selected Projects',
    scrollHint: 'Scroll to expand Projects',
    variant: 'frame',
    startScale: 0.46,
    startRadius: 28,
    endRadius: 0,
    scrollDistance: 0.9,
  },
  'projects-to-experience': {
    id: 'projects-to-experience',
    eyebrow: 'Chapter 04 · Journey',
    title: 'Experience & Leadership',
    scrollHint: 'Scroll to expand Experience',
    variant: 'perspective',
    startScale: 0.48,
    startRadius: 26,
    endRadius: 0,
    scrollDistance: 0.85,
  },
  'experience-to-tech': {
    id: 'experience-to-tech',
    eyebrow: 'Chapter 05 · Craft',
    title: 'Tech & Interests',
    scrollHint: 'Scroll to expand Tech & Interests',
    variant: 'horizon',
    startScale: 0.44,
    startRadius: 32,
    endRadius: 0,
    scrollDistance: 0.85,
  },
  'tech-to-contact': {
    id: 'tech-to-contact',
    eyebrow: 'Chapter 06 · Connect',
    title: 'Get in Touch',
    scrollHint: 'Scroll to expand Contact',
    variant: 'emerge',
    startScale: 0.5,
    startRadius: 24,
    endRadius: 0,
    scrollDistance: 0.8,
  },
}
