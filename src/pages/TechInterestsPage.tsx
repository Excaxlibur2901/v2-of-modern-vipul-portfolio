import { useEffect, useRef, type PointerEvent } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TECH_HERO } from '../data/techInterests'
import { ABOUT_CONTENT } from '../data/about'
import { useTheme } from '../context/ThemeContext'
import { SunlitAtmosphere } from '../components/environment/SunlitAtmosphere'
import { CloudMistLayer } from '../components/environment/CloudMistLayer'
import { AtmosphereCanvas } from '../components/about/AtmosphereCanvas'
import { SectionEyebrow } from '../components/about/SectionEyebrow'
import { TechStackSection } from '../components/tech/TechStackSection'
import { ExploringSection } from '../components/tech/ExploringSection'
import { BeyondTechGrid } from '../components/tech/BeyondTechGrid'

gsap.registerPlugin(ScrollTrigger)

export function TechInterestsPage() {
  const { isDark } = useTheme()
  const pageRef = useRef<HTMLElement | null>(null)
  const skyLayerRef = useRef<HTMLDivElement | null>(null)
  const bottomMountainRef = useRef<HTMLDivElement | null>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const pointerX = useSpring(rawX, { stiffness: 70, damping: 24 })
  const pointerY = useSpring(rawY, { stiffness: 70, damping: 24 })
  const skyX = useTransform(pointerX, [-1, 1], [-8, 8])
  const skyY = useTransform(pointerY, [-1, 1], [-5, 5])

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    rawX.set(((e.clientX - rect.left) / rect.width) * 2 - 1)
    rawY.set(((e.clientY - rect.top) / rect.height) * 2 - 1)
  }

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !pageRef.current) return

    const ctx = gsap.context(() => {
      if (skyLayerRef.current) {
        gsap.to(skyLayerRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: pageRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        })
      }
      if (bottomMountainRef.current) {
        gsap.to(bottomMountainRef.current, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: pageRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.85,
          },
        })
      }
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <motion.section
      ref={pageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        rawX.set(0)
        rawY.set(0)
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Tech and Interests"
      className="relative min-h-screen w-full overflow-hidden bg-[#fbf7f2] pb-20 pt-[5.25rem] transition-colors duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[#0c0b0a] lg:pt-[5.5rem]"
    >
      {/* Living Atmospheric Sky & Sunbeams */}
      <SunlitAtmosphere />

      {/* Top Panoramic Sahyadri Sunset & Maratha Fort Horizon */}
      <div
        ref={skyLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[440px] overflow-hidden will-change-transform sm:h-[500px] lg:h-[540px]"
      >
        <motion.div
          style={{ x: skyX, y: skyY }}
          className="animate-camera-breath h-full w-[104%] -ml-[2%] will-change-transform"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.div
                key="tech-sky-dark"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full bg-[#151114]"
              >
                {/* Luminous twilight-to-saffron Sahyadri sunset sky */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(68%_65%_at_64%_42%,rgba(235,108,28,0.48)_0%,rgba(176,68,18,0.34)_38%,rgba(36,24,28,0.75)_76%,#0e0b0a_100%)]"
                />
                {/* Distant Sahyadri mountain range sunset vista */}
                <img
                  src={ABOUT_CONTENT.mountainsDarkSrc}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover object-[center_62%] opacity-85 mix-blend-lighten brightness-[1.28] contrast-[1.08] saturate-[1.18]"
                  draggable={false}
                />
                {/* Right-side warm sunset-lit Maratha hill fort & bhagwa flag */}
                <img
                  src={ABOUT_CONTENT.fortBgDarkSrc}
                  alt=""
                  className="absolute inset-0 h-full w-full -scale-x-100 object-cover object-[22%_28%] opacity-92 mix-blend-lighten brightness-[1.22] contrast-[1.08] saturate-[1.15]"
                  draggable={false}
                />
                {/* Soft left-side charcoal scrim for crisp heading legibility + smooth bottom fade */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0d0b0a]/92 via-[#0d0b0a]/42 to-transparent lg:w-[52%]" />
                <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#0c0b0a] via-[#0c0b0a]/72 to-transparent" />
              </motion.div>
            ) : (
              <motion.div
                key="tech-sky-light"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <img
                  src="/images/projects/projects-sky-light.jpg"
                  alt=""
                  className="h-full w-full object-cover object-[center_28%] opacity-95"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#fbf7f2]/88 via-[#fbf7f2]/42 to-transparent lg:w-[56%]" />
                <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#fbf7f2] via-[#fbf7f2]/75 to-transparent" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Drifting Clouds & Valley Mist */}
      <CloudMistLayer />

      {/* Bottom Sahyadri Foothills */}
      <div
        ref={bottomMountainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[220px] overflow-hidden will-change-transform sm:h-[260px]"
      >
        <img
          src={isDark ? ABOUT_CONTENT.mountainsDarkSrc : ABOUT_CONTENT.mountainsLightSrc}
          alt=""
          className="mask-sahyadri-top h-full w-full object-cover object-bottom opacity-75"
          draggable={false}
        />
      </div>

      {/* Subtle Dust Motes / Embers */}
      <AtmosphereCanvas />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* 1. Hero Heading & Subtitle */}
        <header className="max-w-xl pt-3 sm:pt-5">
          <SectionEyebrow
            label={TECH_HERO.eyebrow}
            delay={0.08}
            lineWidthClass="w-20 sm:w-28"
          />

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-serif text-[clamp(2.55rem,5vw,4.1rem)] font-bold leading-[1.03] tracking-[-0.025em] text-[#14110e] transition-colors duration-900 dark:text-[#f4ede2]"
          >
            <span>{TECH_HERO.titlePrefix} </span>
            <span className="italic text-[#eb610e]">{TECH_HERO.titleAmp}</span>
            <br />
            <span>{TECH_HERO.titleSuffix}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3.5 max-w-[44ch] text-[0.96rem] leading-[1.6] text-[#28221d] dark:text-[#e3d9cb] sm:text-[1.02rem]"
          >
            {TECH_HERO.subtitle}
          </motion.p>
        </header>

        {/* 2. Two-Column Toolkit & Passions Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.04fr_1fr] lg:items-start lg:gap-10">
          {/* Left: Tech Stack Categories */}
          <TechStackSection />

          {/* Right: Currently Exploring + Beyond Tech */}
          <div className="flex flex-col gap-8">
            <ExploringSection />
            <BeyondTechGrid />
          </div>
        </div>
      </div>
    </motion.section>
  )
}
