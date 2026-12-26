import { motion } from 'framer-motion'
import { TECH_HERO } from '../../data/techInterests'
import { SectionEyebrow } from '../about/SectionEyebrow'
import { TechStackSection } from '../tech/TechStackSection'
import { ExploringSection } from '../tech/ExploringSection'
import { BeyondTechGrid } from '../tech/BeyondTechGrid'

export function TechInterestsSection() {
  return (
    <section
      id="tech-interests"
      aria-label="Tech and Interests"
      className="relative min-h-screen w-full overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFF8F2]/45 via-[#FFF8F2]/60 to-[#FCEDE3]/48 transition-colors duration-900 dark:from-[#0c0b0a]/40 dark:via-[#0c0b0a]/55 dark:to-[#0c0b0a]/40"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* 1. Original Hero Heading & Subtitle */}
        <header className="max-w-xl">
          <SectionEyebrow
            label={TECH_HERO.eyebrow}
            delay={0.06}
            lineWidthClass="w-20 sm:w-28"
          />

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-serif text-[clamp(2.55rem,5vw,4.1rem)] font-bold leading-[1.03] tracking-[-0.025em] text-[#14110e] transition-colors duration-900 dark:text-[#f4ede2]"
          >
            <span>{TECH_HERO.titlePrefix} </span>
            <span className="italic text-[#eb610e]">{TECH_HERO.titleAmp}</span>
            <br />
            <span>{TECH_HERO.titleSuffix}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3.5 max-w-[44ch] text-[0.96rem] leading-[1.6] text-[#28221d] dark:text-[#e3d9cb] sm:text-[1.02rem]"
          >
            {TECH_HERO.subtitle}
          </motion.p>
        </header>

        {/* 2. Original Two-Column Toolkit & Passions Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.04fr_1fr] lg:items-start lg:gap-10">
          <TechStackSection />

          <div className="flex flex-col gap-8">
            <ExploringSection />
            <BeyondTechGrid />
          </div>
        </div>
      </div>
    </section>
  )
}
