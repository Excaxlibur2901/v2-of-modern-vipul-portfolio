export interface SocialLinkItem {
  id: 'email' | 'linkedin' | 'github' | 'instagram' | 'spotify'
  label: string
  displayHandle: string
  href: string
  external: boolean
}

export const CONTACT_HEADER = {
  eyebrow: "LET'S CONNECT",
  titlePrefix: 'Get in',
  titleAccent: 'Touch.',
  subtitle:
    "Have a project in mind, a collaboration opportunity, or just want to say hi? I'd love to hear from you!",
} as const

export const CONTACT_EMAIL = 'vipulahirrao@gmail.com'

export const SUBJECT_OPTIONS = [
  'Project Collaboration',
  'Freelance Work',
  'Tech Discussion / Community',
  'Schedule a Call',
  'General Inquiry',
] as const

/**
 * Strictly grounded in the user's provided actual contact & social links.
 */
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'email',
    label: 'Email',
    displayHandle: 'vipulahirrao@gmail.com',
    href: 'mailto:vipulahirrao@gmail.com',
    external: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    displayHandle: '/in/vipul-ahirrao',
    href: 'https://www.linkedin.com/in/vipul-ahirrao-097a95332/',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    displayHandle: '/vipulahirrao',
    href: 'https://github.com/vipulahirrao',
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    displayHandle: '@vipul.ahirrao_',
    href: 'https://www.instagram.com/vipul.ahirrao_/',
    external: true,
  },
  {
    id: 'spotify',
    label: 'Spotify',
    displayHandle: '/vipulahirrao',
    href: 'https://open.spotify.com/user/vipulahirrao',
    external: true,
  },
]

export const COLLABORATION_BANNER = {
  headingPrefix: "Let's Build Something",
  headingAccent: 'Together!',
  subtitle:
    'Open to project collaborations, freelance work, tech discussions and community initiatives.',
  ctaLabel: 'Schedule a Call',
} as const
