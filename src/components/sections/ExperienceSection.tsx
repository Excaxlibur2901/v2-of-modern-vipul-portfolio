import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  EXPERIENCE_HEADER,
  EXPERIENCE_ROLES,
  TIMELINE_MARKERS,
  type TimelineMarker,
} from '../../data/experience'
import { SectionEyebrow } from '../about/SectionEyebrow'
import { TimelineRail } from '../experience/TimelineRail'
import { ExperienceCard } from '../experience/ExperienceCard'
import { CertificationsGrid } from '../experience/CertificationsGrid'
import { KeyAchievementsList } from '../experience/KeyAchievementsList'

gsap.registerPlugin(ScrollTrigger)

export function ExperienceSection() {
  const [expandedRoleId, setExpandedRoleId] = useState<string>('gsa')
  const [activeTimelineId, setActiveTimelineId] = useState<string>('2026')

  const sectionRef = useRef<HTMLElement | null>(null)
  const cardsContainerRef = useRef<HTMLDivElement | null>(null)
  const spineFillRef = useRef<HTMLSpanElement | null>(null)
  const roleCardRefs = useRef<Record<string, HTMLDivElement | null>>({})

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !sectionRef.current || !cardsContainerRef.current) return

    const ctx = gsap.context(() => {
      if (spineFillRef.current) {
        gsap.fromTo(
          spineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: cardsContainerRef.current,
              start: 'top 68%',
              end: 'bottom 48%',
              scrub: 0.45,
            },
          },
        )
      }

      EXPERIENCE_ROLES.forEach((role) => {
        const el = roleCardRefs.current[role.id]
        if (!el) return
        ScrollTrigger.create({
          trigger: el,
          start: 'top 56%',
          end: 'bottom 42%',
          onEnter: () => setActiveTimelineId(role.timelineId),
          onEnterBack: () => setActiveTimelineId(role.timelineId),
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSelectMarker = (marker: TimelineMarker) => {
    setActiveTimelineId(marker.id)
    if (marker.linkedExperienceId) {
      setExpandedRoleId(marker.linkedExperienceId)
      const targetCard = roleCardRefs.current[marker.linkedExperienceId]
      targetCard?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  const handleToggleRole = (roleId: string, timelineId: string) => {
    setActiveTimelineId(timelineId)
    setExpandedRoleId((curr) => (curr === roleId ? '' : roleId))
  }

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-label="Experience Timeline"
      className="relative min-h-screen w-full overflow-x-clip py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFF8F2]/45 via-[#FFF8F2]/60 to-[#FCEDE3]/48 transition-colors duration-900 dark:from-[#0c0b0a]/42 dark:via-[#0c0b0a]/55 dark:to-[#0c0b0a]/42"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* 1. Original Hero Heading & Subtitle */}
        <header className="max-w-xl">
          <SectionEyebrow
            label={EXPERIENCE_HEADER.eyebrow}
            delay={0.06}
            lineWidthClass="w-20 sm:w-28"
          />

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-serif text-[clamp(2.55rem,5vw,4.15rem)] font-bold italic leading-[1.03] tracking-[-0.025em] text-[#14110e] transition-colors duration-900 dark:text-[#f4ede2]"
          >
            <span>{EXPERIENCE_HEADER.titlePrefix}</span>
            <span className="text-[#eb610e]">{EXPERIENCE_HEADER.titleAccent}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-[44ch] text-[0.96rem] leading-[1.6] text-[#28221d] dark:text-[#e3d9cb] sm:text-[1.02rem]"
          >
            {EXPERIENCE_HEADER.subtitle}
          </motion.p>
        </header>

        {/* 2. Original 2-Column Editorial Timeline Layout */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.45fr_1fr] lg:items-start lg:gap-10">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[118px_minmax(0,1fr)] lg:items-start lg:gap-5">
            <TimelineRail
              markers={TIMELINE_MARKERS}
              activeId={activeTimelineId}
              onSelect={handleSelectMarker}
              spineFillRef={spineFillRef}
            />

            <div ref={cardsContainerRef} className="flex flex-col gap-3.5">
              {EXPERIENCE_ROLES.map((item, idx) => (
                <div
                  key={item.id}
                  ref={(el) => {
                    roleCardRefs.current[item.id] = el
                  }}
                >
                  <ExperienceCard
                    item={item}
                    index={idx}
                    isExpanded={expandedRoleId === item.id}
                    onToggle={() => handleToggleRole(item.id, item.timelineId)}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-7">
            <CertificationsGrid />
            <KeyAchievementsList />
          </div>
        </div>
      </div>
    </section>
  )
}
