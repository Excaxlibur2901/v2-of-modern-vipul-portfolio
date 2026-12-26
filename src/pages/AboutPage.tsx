import { useEffect, useRef, type PointerEvent } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ABOUT_CONTENT } from '../data/about'
import { LivingSahyadriScene } from '../components/environment/LivingSahyadriScene'
import { CharacterStage } from '../components/about/CharacterStage'
import { SectionEyebrow } from '../components/about/SectionEyebrow'
import { ProfileDetailsList } from '../components/about/ProfileDetailsList'
import { MaharashtraMark } from '../components/about/MaharashtraMark'
import { AchievementCards } from '../components/about/AchievementCards'
import { BeyondCodeStrip } from '../components/about/BeyondCodeStrip'
import { MyDayFlowSection } from '../components/dayflow/MyDayFlowSection'

gsap.registerPlugin(ScrollTrigger)

export function AboutPage() {
  const heroRef = useRef<HTMLElement | null>(null)
  const fortLayerRef = useRef<HTMLDivElement | null>(null)
  const mountainLayerRef = useRef<HTMLDivElement | null>(null)
  const characterWrapRef = useRef<HTMLDivElement | null>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const pointerX = useSpring(rawX, { stiffness: 75, damping: 22, mass: 0.7 })
  const pointerY = useSpring(rawY, { stiffness: 75, damping: 22, mass: 0.7 })

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    rawX.set(nx)
    rawY.set(ny)
  }

  const handlePointerLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  // Multi-speed GSAP ScrollTrigger camera depth across fort, mountains, and portrait
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !heroRef.current) return

    const ctx = gsap.context(() => {
      if (fortLayerRef.current) {
        gsap.to(fortLayerRef.current, {
          yPercent: 11,
          scale: 1.045,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        })
      }

      if (mountainLayerRef.current) {
        gsap.to(mountainLayerRef.current, {
          yPercent: -9,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.85,
          },
        })
      }

      if (characterWrapRef.current) {
        gsap.to(characterWrapRef.current, {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        })
      }
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full overflow-x-clip bg-[#fbf7f2] transition-colors duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[#0c0b0a]"
    >
      {/* Hero / Living Sahyadri Composition */}
      <section
        ref={heroRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label="About Vipul Ahirrao"
        className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden bg-[#fbf7f2] pt-[4.5rem] transition-colors duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[#0c0b0a] lg:pt-[4.75rem]"
      >
        {/* Multi-plane Living Sahyadri Environment */}
        <LivingSahyadriScene
          variant="hero"
          pointerX={pointerX}
          pointerY={pointerY}
          fortLayerRef={fortLayerRef}
          mountainLayerRef={mountainLayerRef}
        />

        {/* Foreground Content Grid */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] min-w-0 flex-1 flex-col justify-end px-5 pb-12 pt-3 sm:px-9 sm:pb-14 lg:grid lg:grid-cols-[minmax(360px,0.82fr)_minmax(0,1.28fr)] lg:items-end lg:gap-8 lg:px-12 lg:pb-0 lg:pt-4 xl:grid-cols-[minmax(410px,0.82fr)_minmax(0,1.28fr)] xl:gap-12 xl:px-14">
          {/* Left Stage: Character Portrait + Saffron Sun Disc + Brush Swoosh */}
          <div
            ref={characterWrapRef}
            className="relative order-1 flex min-w-0 items-end justify-center will-change-transform lg:justify-start"
          >
            <CharacterStage pointerX={pointerX} pointerY={pointerY} />
          </div>

          {/* Right Stage: Editorial Intro, Details, Emblem, Achievement Cards, Beyond Code */}
          <div className="relative order-2 -mx-5 flex min-w-0 flex-col justify-center bg-gradient-to-b from-[#fbf7f2]/92 via-[#fbf7f2]/72 to-transparent px-5 pt-6 transition-colors duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] dark:from-[#0c0b0a]/88 dark:via-[#0c0b0a]/62 sm:mx-0 sm:bg-none sm:px-0 sm:pt-7 lg:self-center lg:pb-14 lg:pt-2 xl:pb-16 dark:sm:bg-none">
            {/* Soft full-bleed transition scrim above mobile copy */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 inset-x-0 h-20 bg-gradient-to-t from-[#fbf7f2]/92 to-transparent dark:from-[#0c0b0a]/88 sm:hidden"
            />

            {/* Top row: Eyebrow + Name + Decorative Maharashtra Mark */}
            <div className="relative flex min-w-0 items-start justify-between gap-4 sm:gap-6">
              <div className="min-w-0 flex-1">
                <SectionEyebrow
                  label={ABOUT_CONTENT.eyebrow}
                  delay={0.12}
                  lineWidthClass="w-16 sm:w-40 lg:w-48"
                />

                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.72, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-3.5 font-serif text-[clamp(2.35rem,4.8vw,4.65rem)] font-bold italic leading-[1.04] tracking-[-0.025em] text-[#14110e] transition-colors duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] dark:text-[#f4ede2] sm:whitespace-nowrap"
                >
                  <span className="inline-block pr-2 sm:pr-3">{ABOUT_CONTENT.firstName}</span>
                  <span className="inline-block text-[#eb610e]">
                    {ABOUT_CONTENT.lastName}
                    <span className="transition-colors duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] dark:text-[#f4ede2]">.</span>
                  </span>
                </motion.h1>
              </div>

              {/* Maharashtra State Outline + Fort Gate Emblem */}
              <div className="w-[78px] shrink-0 pt-1 sm:w-[132px] md:w-[144px] lg:w-[148px] xl:w-[172px]">
                <MaharashtraMark />
              </div>
            </div>

            {/* Bio + Vertical Hairline + Education/Location Split */}
            <div className="mt-5 grid min-w-0 grid-cols-1 gap-5 md:grid-cols-[minmax(0,1.22fr)_auto_minmax(0,0.92fr)] md:items-center md:gap-6 lg:mt-6 lg:gap-7">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-[44ch] text-[0.98rem] font-normal leading-[1.66] text-[#28221d] transition-colors duration-400 dark:text-[#efe7db]/92 sm:text-[1.04rem] lg:text-[1.06rem]"
              >
                {ABOUT_CONTENT.bio}
              </motion.p>

              {/* Vertical Divider on Tablet/Desktop */}
              <motion.span
                aria-hidden="true"
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="hidden h-[88px] w-[1.5px] origin-top bg-[#14110e]/55 transition-colors duration-400 dark:w-px dark:bg-[#f4ede2]/30 md:block"
              />

              {/* Horizontal Divider on Mobile */}
              <span
                aria-hidden="true"
                className="block h-px w-full bg-gradient-to-r from-[#14110e]/24 via-[#14110e]/10 to-transparent dark:from-[#f4ede2]/22 dark:via-[#f4ede2]/10 md:hidden"
              />

              <div className="min-w-0">
                <ProfileDetailsList />
              </div>
            </div>

            {/* Achievement Cards Row */}
            <div className="mt-8 lg:mt-9">
              <AchievementCards />
            </div>

            {/* Beyond Code Strip (6 Interests) */}
            <div className="mt-9 lg:mt-10">
              <BeyondCodeStrip />
            </div>
          </div>
        </div>
      </section>

      {/* My Day Flow — Live Time & Activity Carousel */}
      <MyDayFlowSection />
    </motion.div>
  )
}
