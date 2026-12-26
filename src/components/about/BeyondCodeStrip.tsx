import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Clapperboard, Coffee, Dumbbell, Gamepad2, Mountain } from 'lucide-react'
import { BEYOND_CODE, type InterestItem } from '../../data/about'
import { SectionEyebrow } from './SectionEyebrow'

function renderInterestIcon(icon: InterestItem['icon']) {
  const cls =
    'h-8 w-8 text-[#1a1613] transition-all duration-300 group-hover:scale-110 group-hover:text-[#eb610e] dark:text-[#f4ede2]/92 sm:h-[2.1rem] sm:w-[2.1rem]'
  switch (icon) {
    case 'trekking':
      return <Mountain className={cls} strokeWidth={1.65} />
    case 'fitness':
      return <Dumbbell className={cls} strokeWidth={1.65} />
    case 'movies':
      return <Clapperboard className={cls} strokeWidth={1.65} />
    case 'reading':
      return <BookOpen className={cls} strokeWidth={1.65} />
    case 'chai':
      return <Coffee className={cls} strokeWidth={1.65} />
    case 'gaming':
      return <Gamepad2 className={cls} strokeWidth={1.65} />
  }
}

export function BeyondCodeStrip() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const activeInterest = BEYOND_CODE.find((i) => i.id === hoveredId)

  return (
    <section aria-labelledby="beyond-code-heading" className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div id="beyond-code-heading">
          <SectionEyebrow label="BEYOND CODE" delay={0.42} lineWidthClass="w-24 sm:w-40" />
        </div>
        <span
          aria-live="polite"
          className={`hidden text-[0.8rem] font-medium italic text-[#eb610e] transition-opacity duration-300 sm:inline ${
            activeInterest ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {activeInterest?.caption ?? ''}
        </span>
      </div>

      {/* Desktop: clean 6-column horizontal strip with subtle vertical hairlines.
          Tablet/Mobile: balanced 2/3-column card grid. */}
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:mt-7 md:grid-cols-6 md:gap-0">
        {BEYOND_CODE.map((item, idx) => {
          const isLast = idx === BEYOND_CODE.length - 1
          return (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.12 + idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(item.id)}
              onBlur={() => setHoveredId(null)}
              tabIndex={0}
              className={`group relative flex flex-col items-center justify-center rounded-xl border border-[#e7d6c3] bg-[#fdfaf5]/82 px-3 py-4 text-center transition-all duration-300 hover:border-[#eb610e]/50 hover:bg-[#fffdf9] dark:border-[#f4ede2]/10 dark:bg-[#13100d]/55 dark:hover:border-[#ea6a19]/45 dark:hover:bg-[#1a1410]/80 md:rounded-none md:border-y-0 md:border-l-0 md:bg-transparent md:px-2 md:py-1.5 md:hover:bg-transparent dark:md:bg-transparent dark:md:hover:bg-transparent ${
                !isLast ? 'md:border-r md:border-[#14110e]/18 dark:md:border-[#f4ede2]/22' : 'md:border-r-0'
              }`}
            >
              <span className="relative flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-11 w-11 scale-75 rounded-full bg-[#eb610e]/0 blur-lg transition-all duration-500 group-hover:scale-125 group-hover:bg-[#eb610e]/16 dark:group-hover:bg-[#ea6a19]/22"
                />
                <span className="relative transition-transform duration-300 group-hover:-translate-y-1">
                  {renderInterestIcon(item.icon)}
                </span>
              </span>

              <span className="mt-2.5 text-[0.88rem] font-medium tracking-[0.005em] text-[#1c1814] transition-colors duration-300 group-hover:text-[#eb610e] dark:font-normal dark:text-[#e7ddd0]/92 dark:group-hover:text-[#f4ede2] sm:text-[0.92rem]">
                {item.label}
              </span>

              {/* Small mobile/tablet caption */}
              <span className="mt-1 text-[0.7rem] leading-snug text-[#6f6458] dark:text-[#9e9385] md:hidden">
                {item.caption}
              </span>

              {/* Subtle saffron indicator bar on desktop hover */}
              <span
                aria-hidden="true"
                className="mt-1.5 hidden h-[2px] w-0 rounded-full bg-[#eb610e] transition-all duration-300 group-hover:w-7 md:block"
              />
            </motion.li>
          )
        })}
      </ul>
    </section>
  )
}
