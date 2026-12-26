import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Award, ChevronDown, Gem, Trophy } from 'lucide-react'
import { KEY_ACHIEVEMENTS, type KeyAchievementItem } from '../../data/experience'

function renderAchievementIcon(icon: KeyAchievementItem['icon']) {
  const cls = 'h-5 w-5 text-[#eb610e] transition-transform duration-300 group-hover:scale-110'
  switch (icon) {
    case 'trophy':
      return <Trophy className={cls} strokeWidth={1.8} />
    case 'gem':
      return <Gem className={cls} strokeWidth={1.8} />
    case 'ribbon':
      return <Award className={cls} strokeWidth={1.8} />
  }
}

export function KeyAchievementsList() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section aria-labelledby="key-achievements-heading">
      <div className="flex items-center gap-3">
        <span className="font-bold text-[#eb610e]">/</span>
        <h3
          id="key-achievements-heading"
          className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-[#14110e] dark:text-[#e7ddd0]"
        >
          KEY ACHIEVEMENTS
        </h3>
      </div>

      <div className="mt-3.5 flex flex-col gap-3">
        {KEY_ACHIEVEMENTS.map((item, idx) => {
          const isOpen = item.id === expandedId
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: 0.1 + idx * 0.05 }}
              className={`group overflow-hidden rounded-[12px] border backdrop-blur-sm transition-all duration-300 ${
                isOpen
                  ? 'border-[#F36B21]/70 bg-[#FFFCF9] shadow-[0_14px_30px_-16px_rgba(243,107,33,0.26)] dark:border-[#ea6a19]/70 dark:bg-[#181410]'
                  : 'border-[#F2D8C7] bg-[#FFFCF9]/92 shadow-[0_8px_22px_-16px_rgba(148,78,28,0.18)] hover:border-[#F36B21]/55 hover:bg-[#FFFCF9] dark:border-[#c9b498]/22 dark:bg-[#13100e]/82 dark:shadow-none dark:hover:border-[#ea6a19]/55'
              }`}
            >
              <button
                type="button"
                onClick={() => setExpandedId((curr) => (curr === item.id ? null : item.id))}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#eb610e]/20 bg-[#eb610e]/8">
                    {renderAchievementIcon(item.icon)}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-sans text-[0.95rem] font-bold text-[#14110e] transition-colors group-hover:text-[#eb610e] dark:text-[#f4ede2]">
                      {item.title}
                    </h4>
                    <p className="truncate text-[0.78rem] text-[#5c5349] dark:text-[#a99d8f]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? 'border-[#eb610e] bg-[#eb610e] text-white'
                      : 'border-[#eb610e]/45 text-[#eb610e] group-hover:bg-[#eb610e] group-hover:text-white'
                  }`}
                >
                  {isOpen ? (
                    <ChevronDown className="h-3.5 w-3.5 rotate-180" />
                  ) : (
                    <ArrowRight className="h-3.5 w-3.5" />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-[#14110e]/8 px-4 py-3 text-[0.82rem] leading-relaxed text-[#433a31] dark:border-[#f4ede2]/10 dark:text-[#cfc4b5]">
                      {item.detail}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
