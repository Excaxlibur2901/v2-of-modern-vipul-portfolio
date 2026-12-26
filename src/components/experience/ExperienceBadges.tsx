import type { ExperienceItem } from '../../data/experience'

interface OrgBadgeProps {
  badge: ExperienceItem['badge']
  size?: 'md' | 'sm'
}

/**
 * Crisp inline vector badges for Google for Developers, ISTE, CodAstra, and Antratech.
 */
export function OrgBadge({ badge, size = 'md' }: OrgBadgeProps) {
  const dim = size === 'sm' ? 'h-9 w-9' : 'h-12 w-12'

  switch (badge) {
    case 'google':
      return (
        <span
          className={`flex ${dim} shrink-0 items-center justify-center rounded-full border border-[#14110e]/10 bg-white shadow-xs dark:border-white/15 dark:bg-[#1e1a17]`}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            <path
              fill="#EA4335"
              d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0 7.31 0 3.25 2.69 1.28 6.61l3.67 2.84C5.82 6.86 8.66 5 12 5z"
            />
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.52-1.14 2.82-2.4 3.68l3.73 2.9c2.18-2.01 3.69-4.97 3.69-8.82z"
            />
            <path
              fill="#FBBC05"
              d="M4.95 14.55A6.96 6.96 0 0 1 4.58 12c0-.89.16-1.75.37-2.55L1.28 6.61A11.97 11.97 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l3.67-2.84z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.73-2.9c-1.08.72-2.45 1.16-4.2 1.16-3.34 0-6.18-1.86-7.05-4.8L1.28 17.39C3.25 21.31 7.31 24 12 24z"
            />
          </svg>
        </span>
      )

    case 'iste':
      return (
        <span
          className={`flex ${dim} shrink-0 items-center justify-center rounded-full border border-[#14110e]/10 bg-[#0d3b7a] text-[0.72rem] font-bold tracking-wider text-white shadow-xs`}
        >
          ISTE
        </span>
      )

    case 'codastra':
      return (
        <span
          className={`flex ${dim} shrink-0 items-center justify-center rounded-full border border-[#14110e]/10 bg-[#f6f1eb] font-mono text-sm font-bold text-[#6d28d9] shadow-xs dark:border-white/15 dark:bg-[#1f1926] dark:text-[#a78bfa]`}
        >
          &lt;/&gt;
        </span>
      )

    case 'antratech':
      return (
        <span
          className={`flex ${dim} shrink-0 items-center justify-center rounded-full border border-[#14110e]/10 bg-[#faf5ff] shadow-xs dark:border-white/15 dark:bg-[#1f1628]`}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            <path
              d="M12 3L4.5 20h3.3l1.6-3.8h5.2L16.2 20h3.3L12 3zm-1.4 10.3L12 9.8l1.4 3.5h-2.8z"
              fill="url(#antraGrad)"
            />
            <defs>
              <linearGradient id="antraGrad" x1="4" y1="3" x2="20" y2="20" gradientUnits="userSpaceOnUse">
                <stop stopColor="#7c3aed" />
                <stop offset="1" stopColor="#eb610e" />
              </linearGradient>
            </defs>
          </svg>
        </span>
      )
  }
}
