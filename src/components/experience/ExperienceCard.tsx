import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, ChevronDown } from 'lucide-react'
import type { ExperienceItem } from '../../data/experience'
import { OrgBadge } from './ExperienceBadges'

interface ExperienceCardProps {
  item: ExperienceItem
  index: number
  isExpanded: boolean
  onToggle: () => void
}

export function ExperienceCard({
  item,
  index,
  isExpanded,
  onToggle,
}: ExperienceCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: 0.06 + index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-[14px] border transition-all duration-300 backdrop-blur-md ${
        isExpanded
          ? 'border-[#F36B21]/75 bg-[#FFFCF9] shadow-[0_18px_40px_-20px_rgba(243,107,33,0.28)] dark:border-[#ea6a19]/75 dark:bg-[#171310]/92 dark:shadow-[0_20px_48px_-22px_rgba(234,106,25,0.28)]'
          : 'border-[#F2D8C7] bg-[#FFFCF9]/92 shadow-[0_10px_28px_-20px_rgba(148,78,28,0.18)] hover:border-[#F36B21]/55 hover:bg-[#FFFCF9] dark:border-[#c9b498]/22 dark:bg-[#13100e]/82 dark:shadow-none dark:hover:border-[#ea6a19]/55'
      }`}
    >
      {/* Subtle Google G watermark accent on the expanded Google card */}
      {item.badge === 'google' && isExpanded && (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 -right-5 h-28 w-28 opacity-[0.16] dark:opacity-[0.12]"
        >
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
      )}

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="relative z-[1] flex w-full cursor-pointer items-start justify-between gap-4 px-4 py-4 text-left sm:px-5 sm:py-4.5"
      >
        <div className="flex min-w-0 items-start gap-3.5 sm:gap-4">
          <OrgBadge badge={item.badge} />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-sans text-[1.05rem] font-bold leading-snug tracking-[-0.01em] text-[#14110e] transition-colors duration-300 group-hover:text-[#eb610e] dark:text-[#f4ede2] sm:text-[1.12rem]">
                {item.role}
              </h3>
            </div>

            <p className="mt-0.5 text-[0.83rem] font-medium text-[#4a4138] dark:text-[#c7bbb0]">
              <span>{item.organization}</span>
              <span className="mx-1.5 text-[#eb610e]">·</span>
              <span className="text-[#6f6458] dark:text-[#9e9385]">{item.period}</span>
            </p>

            <p className="mt-2 text-[0.88rem] leading-[1.58] text-[#2e2924] dark:text-[#dfd5c7]">
              {item.summary}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          {item.isActive && (
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/12 px-2.5 py-0.5 text-[0.72rem] font-semibold text-emerald-700 dark:text-emerald-300 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Active
            </span>
          )}

          <span
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ${
              isExpanded
                ? 'border-[#eb610e] bg-[#eb610e] text-white'
                : 'border-[#eb610e]/45 text-[#eb610e] group-hover:bg-[#eb610e] group-hover:text-white'
            }`}
          >
            {isExpanded ? (
              <ChevronDown className="h-4 w-4 rotate-180 transition-transform" />
            ) : (
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            )}
          </span>
        </div>
      </button>

      {/* Expandable Details & Tags */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="relative z-[1] border-t border-[#14110e]/8 px-4 pb-4 pt-3.5 dark:border-[#f4ede2]/10 sm:px-5 sm:pl-[4.75rem]">
              <ul className="space-y-1.5">
                {item.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-[0.84rem] leading-relaxed text-[#433a31] dark:text-[#cfc4b5]"
                  >
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#eb610e]" strokeWidth={2.4} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {item.tags && item.tags.length > 0 && (
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#14110e]/12 bg-[#fbf7f2] px-3 py-0.5 text-[0.74rem] font-medium text-[#2e2924] dark:border-[#f4ede2]/15 dark:bg-[#1c1714] dark:text-[#dfd5c7]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}
