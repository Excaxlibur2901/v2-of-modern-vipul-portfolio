import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Download } from 'lucide-react'
import { CONTACT_HEADER } from '../data/contact'
import { RESUME_DOWNLOAD_NAME, RESUME_PDF_PATH } from '../data/resume'
import { ABOUT_CONTENT } from '../data/about'
import { useTheme } from '../context/ThemeContext'
import { SunlitAtmosphere } from '../components/environment/SunlitAtmosphere'
import { CloudMistLayer } from '../components/environment/CloudMistLayer'
import { AtmosphereCanvas } from '../components/about/AtmosphereCanvas'
import { SectionEyebrow } from '../components/about/SectionEyebrow'
import { SocialLinksList } from '../components/contact/SocialLinksList'
import { ContactFormCard } from '../components/contact/ContactFormCard'
import { CollaborationBanner } from '../components/contact/CollaborationBanner'

gsap.registerPlugin(ScrollTrigger)

export function ContactPage() {
  const { isDark } = useTheme()
  const [presetSignal, setPresetSignal] = useState<{ subject: string; nonce: number } | null>(
    null,
  )

  const pageRef = useRef<HTMLElement | null>(null)
  const fortBackdropRef = useRef<HTMLDivElement | null>(null)
  const mountainFooterRef = useRef<HTMLDivElement | null>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const pointerX = useSpring(rawX, { stiffness: 70, damping: 24 })
  const pointerY = useSpring(rawY, { stiffness: 70, damping: 24 })
  const bgX = useTransform(pointerX, [-1, 1], [-8, 8])
  const bgY = useTransform(pointerY, [-1, 1], [-5, 5])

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
      if (fortBackdropRef.current) {
        gsap.to(fortBackdropRef.current, {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: {
            trigger: pageRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        })
      }
      if (mountainFooterRef.current) {
        gsap.to(mountainFooterRef.current, {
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

  const handleScheduleCall = () => {
    setPresetSignal({ subject: 'Schedule a Call', nonce: Date.now() })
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
      aria-label="Contact Vipul Ahirrao"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#fbf7f2] pb-16 pt-[5.5rem] transition-colors duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[#0c0b0a] lg:pt-[6rem]"
    >
      {/* Living Atmospheric Sky & Sunbeams */}
      <SunlitAtmosphere />

      {/* Centered-Left Sunset Maratha Hill Fort & Sahyadri Vista (matching Contact reference) */}
      <div
        ref={fortBackdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden will-change-transform"
      >
        <motion.div
          style={{ x: bgX, y: bgY }}
          className="animate-camera-breath h-full w-[104%] -ml-[2%] will-change-transform"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.div
                key="contact-sky-dark"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <img
                  src={ABOUT_CONTENT.fortBgDarkSrc}
                  alt=""
                  className="h-full w-full object-cover object-[35%_45%] opacity-80 brightness-[1.06]"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0c0b0a]/88 via-[#0c0b0a]/42 to-[#0c0b0a]/85" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0c0b0a]/65 via-transparent to-[#0c0b0a]" />
              </motion.div>
            ) : (
              <motion.div
                key="contact-sky-light"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <img
                  src="/images/projects/projects-sky-light.jpg"
                  alt=""
                  className="h-full w-full object-cover object-[72%_42%] opacity-88"
                  draggable={false}
                />
                {/* Soft left & right ivory scrims so both Social Links and Form Card stay razor-sharp */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#fbf7f2]/95 via-[#fbf7f2]/32 to-[#fbf7f2]/88" />
                <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#fbf7f2]/85 to-transparent" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Drifting Clouds & Mist */}
      <CloudMistLayer />

      {/* Bottom Sahyadri Foothills */}
      <div
        ref={mountainFooterRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[230px] overflow-hidden will-change-transform sm:h-[280px]"
      >
        <img
          src={isDark ? ABOUT_CONTENT.mountainsDarkSrc : ABOUT_CONTENT.mountainsLightSrc}
          alt=""
          className="mask-sahyadri-top h-full w-full object-cover object-bottom opacity-85"
          draggable={false}
        />
      </div>

      {/* Floating Dust Motes / Embers */}
      <AtmosphereCanvas />

      {/* Main Two-Column Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-14">
          {/* Left Column: Intro + Social Links */}
          <div>
            <SectionEyebrow
              label={CONTACT_HEADER.eyebrow}
              delay={0.08}
              lineWidthClass="w-20 sm:w-28"
            />

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-serif text-[clamp(2.55rem,5vw,4.15rem)] font-bold italic leading-[1.03] tracking-[-0.025em] text-[#14110e] transition-colors duration-900 dark:text-[#f4ede2]"
            >
              <span>{CONTACT_HEADER.titlePrefix} </span>
              <span className="text-[#eb610e]">{CONTACT_HEADER.titleAccent}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3.5 max-w-[42ch] text-[0.96rem] leading-[1.64] text-[#28221d] dark:text-[#e3d9cb] sm:text-[1.02rem]"
            >
              {CONTACT_HEADER.subtitle}
            </motion.p>

            <div className="mt-7">
              <SocialLinksList />
            </div>

            {/* Direct Download Resume Button (no preview popover) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7"
            >
              <a
                href={RESUME_PDF_PATH}
                download={RESUME_DOWNLOAD_NAME}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#eb610e]/50 bg-[#fdfaf5]/92 px-5 py-2.5 text-[0.86rem] font-semibold text-[#c34a06] shadow-[0_10px_24px_-14px_rgba(235,97,14,0.35)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eb610e] hover:text-white dark:border-[#ea6a19]/50 dark:bg-[#17120e]/88 dark:text-[#f4964c] dark:hover:bg-[#ea6a19] dark:hover:text-[#0c0b0a]"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>Download Resume</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Contact Form Card + Collaboration Banner */}
          <div className="flex flex-col gap-4">
            <ContactFormCard presetSubjectSignal={presetSignal} />
            <CollaborationBanner onScheduleCall={handleScheduleCall} />
          </div>
        </div>
      </div>
    </motion.section>
  )
}
