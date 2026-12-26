import type { EveningToolId } from '../../data/dayFlow'

interface ToolIconProps {
  id: EveningToolId
  className?: string
}

/**
 * Authentic brand marks sourced from Simple Icons / official vector paths.
 */
export function ToolBrandIcon({ id, className = 'h-5 w-5' }: ToolIconProps) {
  switch (id) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ig-si-grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F58529" />
              <stop offset="35%" stopColor="#DD2A7B" />
              <stop offset="70%" stopColor="#8134AF" />
              <stop offset="100%" stopColor="#515BD4" />
            </linearGradient>
          </defs>
          <path
            fill="url(#ig-si-grad)"
            d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
          />
        </svg>
      )

    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="gemini-si-grad" x1="12%" y1="10%" x2="88%" y2="90%">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="50%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            fill="url(#gemini-si-grad)"
            d="M12 0C12 6.627 6.627 12 0 12c6.627 0 12 5.373 12 12 0-6.627 5.373-12 12-12-6.627 0-12-5.373-12-12z"
          />
        </svg>
      )

    case 'antigravity':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ag-si-grad" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="52%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <path
            fill="url(#ag-si-grad)"
            d="M12 2.4L3.8 20.1a.9.9 0 0 0 1.25 1.15c2.35-1.12 4.55-3.65 6.95-3.65s4.6 2.53 6.95 3.65a.9.9 0 0 0 1.25-1.15L12 2.4Z"
          />
          <path
            fill="#FFFFFF"
            fillOpacity="0.9"
            d="M12 8.2L9.2 14.3c.9-.36 1.84-.56 2.8-.56s1.9.2 2.8.56L12 8.2Z"
          />
        </svg>
      )

    case 'kiro':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect
            x="1.5"
            y="1.5"
            width="21"
            height="21"
            rx="5.5"
            fill="#9046FF"
          />
          <path
            fill="#FFFFFF"
            d="M7.6 6.4h2.5v4.75l4.4-4.75h3.15l-4.75 5.05 5 6.15h-3.15l-3.75-4.7-.9.95v3.75H7.6V6.4Z"
          />
        </svg>
      )

    case 'cursor':
      return (
        <svg
          viewBox="0 0 466.73 532.09"
          className={`${className} text-[#18181b] dark:text-[#f4f4f5]`}
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M457.43 125.94 244.42 2.96a22.13 22.13 0 0 0-22.12 0L9.3 125.94C3.55 129.26 0 135.4 0 142.05v247.99c0 6.65 3.55 12.79 9.3 16.11l213.01 122.98a22.13 22.13 0 0 0 22.12 0l213.01-122.98c5.75-3.32 9.3-9.46 9.3-16.11V142.05c0-6.65-3.55-12.79-9.3-16.11zm-13.38 26.05L238.42 508.15c-1.39 2.4-5.06 1.42-5.06-1.36V273.58c0-4.66-2.49-8.97-6.53-11.31L24.87 145.67c-2.4-1.39-1.42-5.06 1.36-5.06h411.26c5.84 0 9.49 6.33 6.57 11.39h-.01Z"
          />
        </svg>
      )

    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#FF0033"
            d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"
          />
          <path fill="#FFFFFF" d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      )

    case 'japanese':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="jp-si-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F06A5B" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
          </defs>
          <rect
            x="1.5"
            y="1.5"
            width="21"
            height="21"
            rx="5.5"
            fill="url(#jp-si-grad)"
          />
          <text
            x="12"
            y="16.4"
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="700"
            fill="#FFF8F2"
            fontFamily="system-ui, -apple-system, 'Yu Gothic', 'Hiragino Sans', sans-serif"
          >
            あ
          </text>
        </svg>
      )
  }
}
