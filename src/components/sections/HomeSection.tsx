import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react'
import { ABOUT_CONTENT } from '../../data/about'
import { useTheme } from '../../context/ThemeContext'
import { useScrollController } from '../../context/ScrollContext'
import { SectionEyebrow } from '../about/SectionEyebrow'

export function HomeSection() {
  const { isDark } = useTheme()
  const { scrollToSection } = useScrollController()

  return (
    <section
      id="home"
      aria-label="Home — Introduction"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      {/* Subtle saffron brush sun disc framing the Sahyadri horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-[16%] z-[1] w-[320px] opacity-24 sm:right-[4%] sm:top-[14%] sm:w-[440px] lg:right-[7%] lg:w-[500px]"
      >
        <img
          src={ABOUT_CONTENT.sunDiscSrc}
          alt=""
          className={`h-auto w-full select-none object-contain ${
            isDark ? 'opacity-70' : 'opacity-60 saturate-110'
          }`}
          draggable={false}
        />
      </div>

      {/* Top subtle chapter cue */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-4 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 rounded-full border border-[#eb610e]/30 bg-[#fdfaf5]/80 px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#3d352d] backdrop-blur-md dark:border-[#ea6a19]/35 dark:bg-[#14100d]/75 dark:text-[#dfd5c7]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#eb610e]" />
          <span>{isDark ? 'Sahyadri Sunset' : 'Early Morning · Sahyadri'}</span>
        </motion.div>
      </div>

      {/* Center Hero Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-5 py-10 sm:px-10 lg:px-14">
        <div className="max-w-4xl">
          <SectionEyebrow
            label="PORTFOLIO · AIML & SOFTWARE"
            delay={0.06}
            lineWidthClass="w-16 sm:w-32"
          />

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-serif text-[clamp(2.85rem,6.8vw,5.8rem)] font-bold italic leading-[1.01] tracking-[-0.028em] text-[#14110e] transition-colors duration-700 dark:text-[#f4ede2]"
          >
            <span className="block">Building Intelligent</span>
            <span className="block">
              <span className="text-[#eb610e]">Software</span> &amp; AI.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-[48ch] text-[0.98rem] font-normal leading-[1.66] text-[#28221d] dark:text-[#efe7db]/92 sm:text-[1.06rem]"
          >
            Vipul Ahirrao — B.Tech Artificial Intelligence &amp; Machine Learning student at
            RCPCOEP, Shirpur, rooted in Maharashtra.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('about')
              }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#eb610e] px-6 py-3 text-[0.86rem] font-semibold text-white shadow-[0_12px_26px_-10px_rgba(235,97,14,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d85407]"
            >
              <span>Explore Story</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('projects')
              }}
              className="group inline-flex items-center gap-2 rounded-full border border-[#14110e]/16 bg-[#fdfaf5]/88 px-6 py-3 text-[0.86rem] font-semibold text-[#14110e] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#eb610e]/60 hover:text-[#eb610e] dark:border-[#f4ede2]/20 dark:bg-[#171310]/80 dark:text-[#f4ede2] dark:hover:border-[#ea6a19]/65"
            >
              <span>View Projects</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <div className="hidden items-center gap-2 rounded-full border border-[#eb610e]/25 bg-[#fdfaf5]/78 px-4 py-2 text-[0.76rem] font-medium text-[#4a4138] backdrop-blur-sm dark:border-[#ea6a19]/30 dark:bg-[#15110e]/75 dark:text-[#cfc4b5] md:inline-flex">
              <Sparkles className="h-3.5 w-3.5 text-[#eb610e]" />
              <span>SIH 2nd Prize · Google Student Ambassador</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between px-5 sm:px-10 lg:px-14">
        <span className="hidden font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#5c5349] dark:text-[#a99d8f] sm:inline">
          Parola · Jalgaon · Maharashtra
        </span>

        <button
          type="button"
          onClick={() => scrollToSection('about')}
          aria-label="Scroll down to About section"
          className="group mx-auto flex cursor-pointer items-center gap-2.5 rounded-full border border-[#14110e]/14 bg-[#fdfaf5]/75 px-4 py-2 text-[0.74rem] font-medium tracking-[0.12em] text-[#433a31] uppercase backdrop-blur-sm transition-colors hover:border-[#eb610e]/55 hover:text-[#eb610e] dark:border-[#f4ede2]/16 dark:bg-[#14100d]/75 dark:text-[#cfc4b5] sm:mx-0"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#eb610e] transition-transform duration-300 group-hover:translate-y-0.5" />
        </button>

        <span className="hidden font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#5c5349] dark:text-[#a99d8f] sm:inline">
          01 / 06
        </span>
      </div>
    </section>
  )
}
