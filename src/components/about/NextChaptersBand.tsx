import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { NEXT_CHAPTERS } from '../../data/about'
import { useScrollController } from '../../context/ScrollContext'

export function NextChaptersBand() {
  const { scrollToSection } = useScrollController()

  return (
    <div
      aria-labelledby="roots-next-heading"
      className="relative z-20 border-t border-[#171717]/10 bg-[#FCEDE3]/78 backdrop-blur-md transition-colors duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] dark:border-[#f4ede2]/10 dark:bg-[#0b0908]/60"
    >
      {/* Subtle warm top glow in dark mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 hidden h-32 bg-gradient-to-b from-[#ea6a19]/[0.06] to-transparent dark:block"
      />

      <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-14 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-16">
          {/* Left editorial statement grounded strictly in supplied facts */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3">
              <span className="font-bold text-[#eb610e]">/</span>
              <span className="text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-[#2e2924] dark:text-[#cfc4b5]">
                ROOTS &amp; DIRECTION
              </span>
              <span className="h-[1.5px] w-16 bg-[#14110e]/35 dark:bg-[#f4ede2]/25" />
            </div>

            <h2
              id="roots-next-heading"
              className="mt-5 font-serif text-[clamp(1.9rem,3.1vw,2.7rem)] font-bold leading-[1.14] tracking-[-0.02em] text-[#14110e] transition-colors duration-400 dark:font-semibold dark:text-[#f4ede2]"
            >
              Grounded in <span className="italic text-[#eb610e]">Maharashtra.</span>
              <br />
              Built for real-world AI.
            </h2>

            <p className="mt-5 max-w-[46ch] text-[0.98rem] leading-[1.72] text-[#433a31] transition-colors duration-400 dark:text-[#c7bbb0]">
              From Parola, Jalgaon to RCPCOEP, Shirpur — pursuing B.Tech in Artificial
              Intelligence &amp; Machine Learning while turning ideas into software shaped
              with clarity, curiosity, and resilience.
            </p>

            <div className="mt-7 inline-flex items-center gap-2.5 text-[0.82rem] font-medium tracking-[0.02em] text-[#5c5349] dark:text-[#a99d8f]">
              <span className="inline-block h-2 w-2 rounded-full bg-[#eb610e]" />
              <span>Keep scrolling to explore projects, leadership, and toolkit</span>
            </div>
          </motion.div>

          {/* Right: Chapter index anchor links */}
          <div className="flex flex-col divide-y divide-[#14110e]/12 border-y border-[#14110e]/12 dark:divide-[#f4ede2]/12 dark:border-[#f4ede2]/12">
            {NEXT_CHAPTERS.map((chapter, idx) => (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <a
                  href={`#${chapter.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(chapter.id)
                  }}
                  className="group flex items-start justify-between gap-6 py-5 transition-colors duration-300 sm:items-center sm:py-6"
                >
                  <div className="flex items-start gap-5 sm:items-center sm:gap-7">
                    <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#eb610e] sm:text-[0.8rem]">
                      {chapter.index}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-serif text-[1.45rem] font-bold italic leading-tight text-[#14110e] transition-colors duration-300 group-hover:text-[#eb610e] dark:font-normal dark:text-[#f4ede2] sm:text-[1.65rem]">
                          {chapter.title}
                        </h3>
                        <span className="rounded-full border border-[#eb610e]/28 bg-[#eb610e]/[0.06] px-2.5 py-0.5 text-[0.65rem] font-medium uppercase tracking-[0.14em] text-[#c34a06] dark:border-[#f4ede2]/14 dark:bg-transparent dark:text-[#b8ae9f]">
                          {chapter.status}
                        </span>
                      </div>
                      <p className="mt-1.5 max-w-[44ch] text-[0.88rem] leading-relaxed text-[#5c5349] transition-colors duration-300 group-hover:text-[#2e2924] dark:text-[#a99d8f] dark:group-hover:text-[#cfc4b5]">
                        {chapter.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#14110e]/16 bg-[#fdfaf6] text-[#14110e] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-[#eb610e] group-hover:bg-[#eb610e] group-hover:text-white dark:border-[#f4ede2]/16 dark:bg-transparent dark:text-[#f4ede2]/80 dark:group-hover:text-[#0c0b0a]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
