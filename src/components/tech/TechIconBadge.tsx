import type { TechIconId } from '../../data/techInterests'

interface TechIconBadgeProps {
  id: TechIconId
}

/**
 * Crisp, recognizable brand-styled vector badges for every technology
 * in Vipul's toolkit. Pure inline SVG — zero external CDN dependency.
 */
export function TechIconBadge({ id }: TechIconBadgeProps) {
  const wrap =
    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#14110e]/10 bg-[#fbf7f2] shadow-xs transition-transform duration-300 group-hover/tech:scale-110 dark:border-white/10 dark:bg-[#1a1613]'

  switch (id) {
    case 'python':
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            <path fill="#3776AB" d="M12 2c-2.8 0-4.5 1.2-4.5 3.4V8h4.6v1H5.8C3.6 9 2 10.6 2 13.1c0 2.4 1.3 4.1 3.5 4.1h1.9v-2.4c0-2 1.6-3.7 3.7-3.7h4.3c1.6 0 2.8-1.2 2.8-2.8V5.4C18.2 3.2 15.8 2 12 2zm-2.3 2.1a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z" />
            <path fill="#FFD43B" d="M16.5 6.8v2.4c0 2-1.6 3.7-3.7 3.7H8.5c-1.6 0-2.8 1.2-2.8 2.8v2.9c0 2.2 2.4 3.4 6.3 3.4 2.8 0 4.5-1.2 4.5-3.4V16H12v-1h6.2c2.2 0 3.8-1.6 3.8-4.1 0-2.4-1.3-4.1-3.5-4.1h-2zm-2.2 11.3a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z" />
          </svg>
        </span>
      )

    case 'java':
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            <path fill="#EA2D2E" d="M11.6 2.5c1.5 1.8-.9 3.4-.5 5 .3 1.1 1.6 1.8 1.3 3.2-.2-1.2-1.8-1.8-2.2-3.1-.5-1.7 1.3-3.1 1.4-5.1zm2.8 1.6c1.2 1.4-.6 2.6-.3 3.8.2.9 1.2 1.4 1 2.5-.2-.9-1.4-1.4-1.7-2.4-.4-1.3 1-2.4 1-3.9z" />
            <path fill="#5382A1" d="M6.8 13.6c0 0-.8.5.6.7 1.7.2 2.6.2 4.5-.2 0 0 .5.3 1.2.6-4.2 1.8-9.5-.1-6.3-1.1zm-.7 2.5c0 0-.9.7.5.8 2.2.2 3.9.2 6.8-.4 0 0 .4.4.9.6-5.2 1.5-10.9.1-8.2-1zm10.8 1.9c1.4-.8 2.2-2.2 1.1-3.1-.9-.7-2.1-.4-2.1-.4s.4-.4.9-.5c1.6-.4 3.4.3 3.4 2.1 0 1.4-1.3 2.5-3.3 2.9v-1zm-11.1 2c4.4.9 10.6.4 12.1-.7 0 0 .5.4-.3.8-2.7 1.1-9.9 1.4-12.7.2-.8-.3.9-.3.9-.3z" />
          </svg>
        </span>
      )

    case 'javascript':
      return (
        <span className={wrap}>
          <span className="flex h-6 w-6 items-end justify-end rounded-[4px] bg-[#F7DF1E] px-1 pb-0.5 font-sans text-[0.68rem] font-extrabold leading-none text-[#111]">
            JS
          </span>
        </span>
      )

    case 'c':
      return (
        <span className={wrap}>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#283593] font-sans text-[0.78rem] font-extrabold text-white">
            C
          </span>
        </span>
      )

    case 'cpp':
      return (
        <span className={wrap}>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#00599C] font-sans text-[0.64rem] font-extrabold tracking-tight text-white">
            C++
          </span>
        </span>
      )

    case 'css':
      return (
        <span className={wrap}>
          <span className="flex h-6 w-6 items-center justify-center rounded-[4px] bg-[#264DE4] font-sans text-[0.58rem] font-extrabold tracking-tight text-white">
            CSS
          </span>
        </span>
      )

    case 'html':
      return (
        <span className={wrap}>
          <span className="flex h-6 w-6 items-center justify-center rounded-[4px] bg-[#E34F26] font-sans text-[0.52rem] font-extrabold tracking-tight text-white">
            HTML
          </span>
        </span>
      )

    case 'react':
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#61DAFB]" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </svg>
        </span>
      )

    case 'nextjs':
      return (
        <span className={wrap}>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#111] font-sans text-[0.76rem] font-bold text-white dark:border dark:border-white/25">
            N
          </span>
        </span>
      )

    case 'nodejs':
      return (
        <span className={wrap}>
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#339933]/15 font-mono text-[0.65rem] font-extrabold text-[#2f8c2f] dark:text-[#68cc68]">
            JS
          </span>
        </span>
      )

    case 'sklearn':
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            <circle cx="10.5" cy="12.5" r="7" fill="#3499CD" />
            <circle cx="15.5" cy="10.5" r="5" fill="#F89939" />
          </svg>
        </span>
      )

    case 'mongodb':
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            <path fill="#47A248" d="M12 2.5C9.4 6.2 7.5 9.1 7.5 13c0 3.3 2 5.9 4.5 6.9 2.5-1 4.5-3.6 4.5-6.9 0-3.9-1.9-6.8-4.5-10.5z" />
            <path fill="#B8E986" d="M12 3.2v16.5c2.2-1 3.9-3.4 3.9-6.6 0-3.5-1.6-6.2-3.9-9.9z" opacity="0.45" />
          </svg>
        </span>
      )

    case 'postgresql':
      return (
        <span className={wrap}>
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#336791] font-mono text-[0.6rem] font-bold text-white">
            SQL
          </span>
        </span>
      )

    case 'firebase':
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            <path fill="#FFA000" d="M5.5 17.5L8.2 3.5c.2-.8 1.2-.9 1.6-.2l2.6 4.8L5.5 17.5z" />
            <path fill="#FFCA28" d="M5.5 17.5l8.8-8.7 2.2-4.2c.4-.7 1.4-.6 1.6.2L19 17.5 12 21.5l-6.5-4z" />
          </svg>
        </span>
      )

    case 'git':
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
            <circle cx="12" cy="9" r="1.4" fill="#fff" />
            <circle cx="12" cy="15" r="1.4" fill="#fff" />
            <circle cx="15" cy="12" r="1.4" fill="#fff" />
            <path stroke="#fff" strokeWidth="1.4" d="M12 9v6m0-4l3 1" />
          </svg>
        </span>
      )

    case 'github':
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#14110e] dark:fill-[#f4ede2]" aria-hidden="true">
            <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
          </svg>
        </span>
      )

    case 'docker':
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-[#2496ED]" aria-hidden="true">
            <path d="M13 6h2v2h-2V6zm-3 0h2v2h-2V6zm0 3h2v2h-2V9zm3 0h2v2h-2V9zm-6 0h2v2H7V9zm9 0h2v2h-2V9zm4.3 2.8c-.6-.4-1.8-.5-2.5-.3-.1-.9-.7-1.7-1.4-2.2l-.3-.2-.2.3c-.4.7-.5 1.6-.2 2.3-.4.2-1 .3-1.5.3H3.4c-.3 1.8.2 3.8 1.5 5 1.4 1.3 3.4 1.9 5.9 1.9 5.3 0 9.1-2.5 10.7-7l.1-.3-.3-.1z" />
          </svg>
        </span>
      )

    case 'vscode':
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#007ACC]" aria-hidden="true">
            <path d="M17.5 2L8.2 10.5 4.4 7.6 2.5 8.8l3.7 3.2-3.7 3.2 1.9 1.2 3.8-2.9L17.5 22l4-1.9V3.9L17.5 2zm0 4.6v10.8l-6.2-5.4 6.2-5.4z" />
          </svg>
        </span>
      )

    case 'figma':
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path fill="#F24E1E" d="M8.5 3h3.5v6H8.5a3 3 0 0 1 0-6z" />
            <path fill="#FF7262" d="M12 3h3.5a3 3 0 0 1 0 6H12V3z" />
            <path fill="#A259FF" d="M8.5 9H12v6H8.5a3 3 0 0 1 0-6z" />
            <path fill="#1ABCFE" d="M15.5 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
            <path fill="#0ACF83" d="M8.5 15H12v3a3 3 0 1 1-3.5-3z" />
          </svg>
        </span>
      )

    case 'linux':
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path fill="#1c1814" className="dark:fill-[#f4ede2]" d="M12 2.5c-2.5 0-4 2.2-4 5.2 0 1.4.4 2.6.4 3.4-.9 1.1-1.9 2.7-1.9 4.7 0 2.5 2.2 4.2 5.5 4.2s5.5-1.7 5.5-4.2c0-2-.9-3.6-1.9-4.7 0-.8.4-2 .4-3.4 0-3-1.5-5.2-4-5.2z" />
            <ellipse cx="12" cy="15.2" rx="3.2" ry="3.8" fill="#fdfaf5" />
            <path fill="#F59E0B" d="M10.2 8.2c.6-.3 3-.3 3.6 0 .3.2.2.8-.4 1-.6.2-2.2.2-2.8 0-.6-.2-.7-.8-.4-1z" />
          </svg>
        </span>
      )
  }
}
