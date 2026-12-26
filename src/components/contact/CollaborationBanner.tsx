import { motion } from 'framer-motion'
import { CalendarDays } from 'lucide-react'
import { COLLABORATION_BANNER } from '../../data/contact'

interface CollaborationBannerProps {
  onScheduleCall: () => void
}

export function CollaborationBanner({ onScheduleCall }: CollaborationBannerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col justify-between gap-4 rounded-[16px] border border-[#F2D8C7] bg-[#FFFCF9]/95 px-5 py-4.5 shadow-[0_14px_34px_-20px_rgba(148,78,28,0.2)] backdrop-blur-md transition-colors duration-400 dark:border-[#c9b498]/22 dark:bg-[#14110f]/86 dark:shadow-none sm:flex-row sm:items-center sm:px-6"
    >
      <div className="flex items-start gap-3.5 sm:items-center">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#eb610e]/22 bg-[#eb610e]/10 text-[#eb610e]">
          <CalendarDays className="h-5 w-5" strokeWidth={1.85} />
        </span>

        <div>
          <h4 className="font-serif text-[1.15rem] font-bold italic leading-snug text-[#14110e] dark:text-[#f4ede2]">
            {COLLABORATION_BANNER.headingPrefix}{' '}
            <span className="text-[#eb610e]">{COLLABORATION_BANNER.headingAccent}</span>
          </h4>
          <p className="mt-1 max-w-[40ch] text-[0.8rem] leading-relaxed text-[#4b4238] dark:text-[#bfb4a5]">
            {COLLABORATION_BANNER.subtitle}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center sm:border-l sm:border-[#14110e]/12 sm:pl-5 dark:sm:border-[#f4ede2]/12">
        <button
          type="button"
          onClick={onScheduleCall}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#eb610e]/45 bg-[#fffdf9] px-4 py-2.5 text-[0.82rem] font-semibold text-[#c34a06] shadow-xs transition-all duration-250 hover:bg-[#eb610e] hover:text-white dark:border-[#ea6a19]/45 dark:bg-[#1b1512] dark:text-[#f4964c] dark:hover:bg-[#ea6a19] dark:hover:text-[#0c0b0a] sm:w-auto"
        >
          <CalendarDays className="h-3.5 w-3.5" />
          <span>{COLLABORATION_BANNER.ctaLabel}</span>
        </button>
      </div>
    </motion.div>
  )
}
