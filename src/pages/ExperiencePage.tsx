import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  EXPERIENCE_HEADER,
  EXPERIENCE_ROLES,
  TIMELINE_MARKERS,
  type TimelineMarker,
} from '../data/experience'
import { ABOUT_CONTENT } from '../data/about'
import { useTheme } from '../context/ThemeContext'
import { SunlitAtmosphere } from '../components/environment/SunlitAtmosphere'
import { CloudMistLayer } from '../components/environment/CloudMistLayer'
import { AtmosphereCanvas } from '../components/about/AtmosphereCanvas'
import { SectionEyebrow } from '../components/about/SectionEyebrow'
import { TimelineRail } from '../components/experience/TimelineRail'
import { ExperienceCard } from '../components/experience/ExperienceCard'
import { CertificationsGrid } from '../components/experience/CertificationsGrid'
import { KeyAchievementsList } from '../components/experience/KeyAchievementsList'

gsap.registerPlugin(ScrollTrigger)

export function ExperiencePage() {
  const { isDark } = useTheme()
  const [expandedRoleId, setExpandedRoleId] = useState<string>('gsa')
  const [activeTimelineId, setActiveTimelineId] = useState<string>('2026')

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

  const handleSelectMarker = (marker: TimelineMarker) => {
    setActiveTimelineId(marker.id)
    if (marker.linkedExperienceId) {
      setExpandedRoleId(marker.linkedExperienceId)
    }
  }

  const handleToggleRole = (roleId: string, timelineId: string) => {
    setActiveTimelineId(timelineId)
    setExpandedRoleId((curr) => (curr === roleId ? '' : roleId))
  }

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
      aria-label="Experience Timeline"
      className="relative min-h-screen w-full overflow-hidden bg-[#fbf7f2] pb-20 pt-[5.25rem] transition-colors duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[#0c0b0a] lg:pt-[5.5rem]"
    >
      {/* Living Atmospheric Sky & Sunbeams */}
      <SunlitAtmosphere />

      {/* Top Panoramic Sahyadri Ridge + Right-Side Maratha Fort Sky */}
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
                key="exp-sky-dark"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <img
                  src={ABOUT_CONTENT.fortBgDarkSrc}
                  alt=""
                  className="h-full w-full -scale-x-100 object-cover object-[22%_28%] opacity-85 brightness-[1.05]"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0c0b0a]/55 via-[#0c0b0a]/25 to-[#0c0b0a]" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0c0b0a]/85 via-[#0c0b0a]/30 to-transparent" />
              </motion.div>
            ) : (
              <motion.div
                key="exp-sky-light"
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

      {/* Drifting Clouds & Mist */}
      <CloudMistLayer />

      {/* Bottom Sahyadri Mountain Foothills */}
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
            label={EXPERIENCE_HEADER.eyebrow}
            delay={0.08}
            lineWidthClass="w-20 sm:w-28"
          />

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-serif text-[clamp(2.55rem,5vw,4.15rem)] font-bold italic leading-[1.03] tracking-[-0.025em] text-[#14110e] transition-colors duration-900 dark:text-[#f4ede2]"
          >
            <span>{EXPERIENCE_HEADER.titlePrefix}</span>
            <span className="text-[#eb610e]">{EXPERIENCE_HEADER.titleAccent}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-[44ch] text-[0.96rem] leading-[1.6] text-[#28221d] dark:text-[#e3d9cb] sm:text-[1.02rem]"
          >
            {EXPERIENCE_HEADER.subtitle}
          </motion.p>
        </header>

        {/* 2. Main 2-Column Editorial Timeline Layout */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.45fr_1fr] lg:items-start lg:gap-10">
          {/* Left: Vertical Year Timeline Rail + 4 Interactive Experience Cards */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[118px_minmax(0,1fr)] lg:gap-5">
            <TimelineRail
              markers={TIMELINE_MARKERS}
              activeId={activeTimelineId}
              onSelect={handleSelectMarker}
            />

            <div className="flex flex-col gap-3.5">
              {EXPERIENCE_ROLES.map((item, idx) => (
                <ExperienceCard
                  key={item.id}
                  item={item}
                  index={idx}
                  isExpanded={expandedRoleId === item.id}
                  onToggle={() => handleToggleRole(item.id, item.timelineId)}
                />
              ))}
            </div>
          </div>

          {/* Right: Internships & Certifications + Key Achievements */}
          <div className="flex flex-col gap-7">
            <CertificationsGrid />
            <KeyAchievementsList />
          </div>
        </div>
      </div>
    </motion.section>
  )
}
