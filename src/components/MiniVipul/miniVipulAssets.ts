import type { SectionId } from '../../data/about'

export type MiniVipulBaseKey = 'standing'

export type MiniVipulPoseKey =
  | 'about'
  | 'projects'
  | 'experience'
  | 'tech'
  | 'contact'

export interface SpriteAssetMeta {
  path: string
  width: number
  height: number
  label: string
}

export const MINI_VIPUL_BASE_ASSETS: Record<MiniVipulBaseKey, SpriteAssetMeta> = {
  standing: {
    path: '/images/mini-vipul/base/standing.png',
    width: 245,
    height: 781,
    label: 'Home — Full-body',
  },
}

export const MINI_VIPUL_POSE_ASSETS: Record<MiniVipulPoseKey, SpriteAssetMeta> = {
  about: {
    path: '/images/mini-vipul/poses/about.png',
    width: 186,
    height: 217,
    label: 'About — Waving',
  },
  projects: {
    path: '/images/mini-vipul/poses/projects.png',
    width: 204,
    height: 203,
    label: 'Projects — Coding',
  },
  experience: {
    path: '/images/mini-vipul/poses/experience.png',
    width: 193,
    height: 234,
    label: 'Experience — Trophy',
  },
  tech: {
    path: '/images/mini-vipul/poses/tech.png',
    width: 186,
    height: 224,
    label: 'Tech — Headphones',
  },
  contact: {
    path: '/images/mini-vipul/poses/contact.png',
    width: 166,
    height: 226,
    label: 'Contact — Greeting',
  },
}

export type SpriteSelection =
  | { category: 'base'; key: MiniVipulBaseKey }
  | { category: 'poses'; key: MiniVipulPoseKey }

export function resolveSpriteAsset(selection: SpriteSelection): SpriteAssetMeta {
  if (selection.category === 'base') {
    return MINI_VIPUL_BASE_ASSETS[selection.key]
  }
  return MINI_VIPUL_POSE_ASSETS[selection.key]
}

export type CompanionEdge = 'left' | 'right'
export type VerticalPlacement = 'top' | 'bottom'

export interface SectionCompanionProfile {
  sectionId: SectionId
  title: string
  pose: SpriteSelection
  speechBubble: string
  edge: CompanionEdge
  desktopBottomPx: number
}

export const SECTION_COMPANION_PROFILES: Record<SectionId, SectionCompanionProfile> = {
  home: {
    sectionId: 'home',
    title: 'Home',
    pose: { category: 'base', key: 'standing' },
    speechBubble: 'Scroll along with me! ✨',
    edge: 'right',
    desktopBottomPx: 26,
  },
  about: {
    sectionId: 'about',
    title: 'About',
    pose: { category: 'poses', key: 'about' },
    speechBubble: 'A little about me! 👋',
    edge: 'right',
    desktopBottomPx: 40,
  },
  projects: {
    sectionId: 'projects',
    title: 'Projects',
    pose: { category: 'poses', key: 'projects' },
    speechBubble: "Check out what I've built! 💻",
    edge: 'left',
    desktopBottomPx: 32,
  },
  experience: {
    sectionId: 'experience',
    title: 'Experience',
    pose: { category: 'poses', key: 'experience' },
    speechBubble: "Here's what I've been up to! 🏆",
    edge: 'right',
    desktopBottomPx: 36,
  },
  'tech-interests': {
    sectionId: 'tech-interests',
    title: 'Tech & Interests',
    pose: { category: 'poses', key: 'tech' },
    speechBubble: 'My tools and obsessions! 🎧',
    edge: 'right',
    desktopBottomPx: 48,
  },
  contact: {
    sectionId: 'contact',
    title: 'Contact',
    pose: { category: 'poses', key: 'contact' },
    speechBubble: "Let's build something together! 🚀",
    edge: 'left',
    desktopBottomPx: 30,
  },
}
