import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { NAV_ITEMS, type SectionId } from '../../data/about'
import { useScrollController } from '../../context/ScrollContext'
import { useTheme } from '../../context/ThemeContext'
import { BrandMonogram } from '../ui/BrandMonogram'
import { ThemeToggle } from '../ui/ThemeToggle'
import { NavbarResumeButton } from '../ui/NavbarResumeButton'

function getDayStageLabel(p: number, isDark: boolean): string {
  if (isDark) {
    if (p < 0.18) return 'Sunset'
    if (p < 0.38) return 'Golden Hour'
    if (p < 0.6) return 'Twilight'
    if (p < 0.82) return 'Blue Hour'
    return 'Midnight'
  }
  if (p < 0.16) return 'Early Morning'
  if (p < 0.42) return 'Sunrise'
  if (p < 0.72) return 'Morning'
  return 'Afternoon'
}

export function Navbar() {
  const { activeSection, subscribeProgress, scrollToSection, pauseScroll, resumeScroll } =
    useScrollController()
  const { isDark } = useTheme()

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hoveredNavId, setHoveredNavId] = useState<SectionId | null>(null)
  const progressBarRef = useRef<HTMLDivElement | null>(null)
  const progressTextRef = useRef<HTMLSpanElement | null>(null)
  const stageTextRef = useRef<HTMLSpanElement | null>(null)

  const activeNavItem = NAV_ITEMS.find((n) => n.id === activeSection) ?? NAV_ITEMS[0]
  const previewItem =
    NAV_ITEMS.find((n) => n.id === (hoveredNavId ?? activeSection)) ?? NAV_ITEMS[0]

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    return subscribeProgress((p) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`
      }
      if (progressTextRef.current) {
        progressTextRef.current.textContent = `${Math.round(p * 100)}%`
      }
      if (stageTextRef.current) {
        stageTextRef.current.textContent = getDayStageLabel(p, isDark)
      }
    })
  }, [subscribeProgress, isDark])

  useEffect(() => {
    if (!menuOpen) {
      resumeScroll()
      document.body.style.overflow = ''
      setHoveredNavId(null)
      return
    }

    pauseScroll()
    document.body.style.overflow = 'hidden'
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
      resumeScroll()
    }
  }, [menuOpen, pauseScroll, resumeScroll])

  const handleSelectSection = (id: SectionId) => {
    setMenuOpen(false)
    window.setTimeout(() => {
      scrollToSection(id)
    }, 90)
  }

  return (
    <>
      {/* Floating Navigation Pill Capsule */}
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6 lg:px-10">
        <div
          className={`pointer-events-auto relative mx-auto flex h-[3.75rem] max-w-[1380px] items-center justify-between overflow-hidden rounded-full border px-4 transition-all duration-500 sm:h-[4.1rem] sm:px-6 ${
            scrolled
              ? 'border-[#171717]/12 bg-[#FFF8F2]/90 shadow-[0_14px_38px_-18px_rgba(20,17,14,0.24)] backdrop-blur-xl dark:border-[#f4ede2]/14 dark:bg-[#0e0c0a]/86 dark:shadow-[0_16px_44px_-16px_rgba(0,0,0,0.85)]'
              : 'border-[#171717]/10 bg-[#FFF8F2]/80 shadow-[0_10px_28px_-18px_rgba(20,17,14,0.16)] backdrop-blur-md dark:border-[#f4ede2]/12 dark:bg-[#0e0c0a]/68'
          }`}
        >
          {/* Left: Brand Monogram + Active Chapter & Day-Cycle Readout */}
          <div className="flex items-center gap-3 sm:gap-4">
            <BrandMonogram onClick={() => setMenuOpen(false)} />

            <div className="hidden items-center gap-2 border-l border-[#14110e]/12 pl-3.5 dark:border-[#f4ede2]/14 sm:flex">
              <span className="font-mono text-[0.68rem] font-semibold tracking-wider text-[#eb610e]">
                {activeNavItem.number}
              </span>
              <span className="text-[0.8rem] font-medium tracking-[0.01em] text-[#1c1814] dark:text-[#ece3d6]">
                {activeNavItem.label}
              </span>
              <span className="hidden text-[#14110e]/25 dark:text-[#f4ede2]/25 md:inline">·</span>
              <span
                ref={stageTextRef}
                className="hidden font-mono text-[0.66rem] uppercase tracking-[0.12em] text-[#6f6458] dark:text-[#9e9385] md:inline"
              >
                {isDark ? 'Sunset' : 'Early Morning'}
              </span>
            </div>
          </div>

          {/* Right Controls: Progress %, Resume, Theme Toggle, Animated Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              aria-hidden="true"
              className="hidden items-center gap-1.5 rounded-full border border-[#14110e]/10 bg-[#fbf7f2]/75 px-2.5 py-1 font-mono text-[0.68rem] font-medium tabular-nums text-[#5c5349] dark:border-[#f4ede2]/12 dark:bg-[#191512]/75 dark:text-[#b8ae9f] md:flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#eb610e]" />
              <span ref={progressTextRef}>0%</span>
            </div>

            <NavbarResumeButton />
            <ThemeToggle />

            {/* Animated Pill Menu Button */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="fullscreen-nav-overlay"
              className={`group inline-flex h-9 cursor-pointer items-center gap-2.5 rounded-full border px-3.5 text-[0.8rem] font-semibold transition-all duration-300 sm:h-10 sm:px-4 ${
                menuOpen
                  ? 'border-[#eb610e] bg-[#eb610e] text-white shadow-[0_0_20px_rgba(235,97,14,0.45)]'
                  : 'border-[#14110e]/14 bg-[#fdfaf5]/90 text-[#14110e] hover:border-[#eb610e]/60 hover:text-[#eb610e] dark:border-[#f4ede2]/16 dark:bg-[#191512]/88 dark:text-[#f4ede2] dark:hover:border-[#ea6a19]/65'
              }`}
            >
              <span className="hidden sm:inline">{menuOpen ? 'Close' : 'Menu'}</span>
              <span className="relative flex h-3.5 w-4 flex-col items-end justify-center gap-[4px]">
                <motion.span
                  animate={
                    menuOpen
                      ? { rotate: 45, y: 3, width: 16 }
                      : { rotate: 0, y: 0, width: 16 }
                  }
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="block h-[1.75px] rounded-full bg-current"
                />
                <motion.span
                  animate={
                    menuOpen
                      ? { rotate: -45, y: -3, width: 16 }
                      : { rotate: 0, y: 0, width: 11 }
                  }
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="block h-[1.75px] rounded-full bg-current transition-all group-hover:w-4"
                />
              </span>
            </button>
          </div>

          {/* Scroll Progress Hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] overflow-hidden rounded-full bg-[#14110e]/8 dark:bg-[#f4ede2]/8"
          >
            <div
              ref={progressBarRef}
              style={{ transform: 'scaleX(0)' }}
              className="h-full w-full origin-left bg-[#eb610e] will-change-transform dark:bg-[#ea6a19]"
            />
          </div>
        </div>
      </header>

      {/* Full-Screen Overlay Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="fullscreen-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[65] flex flex-col justify-between overflow-y-auto bg-[#FFF8F2]/96 px-6 pb-8 pt-24 backdrop-blur-2xl dark:bg-[#0b0908]/96 sm:px-10 md:px-16 lg:px-24 lg:pt-28"
            data-lenis-prevent
          >
            {/* Subtle Ambient Chapter Background Imagery */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={`${previewItem.id}-${isDark ? 'dark' : 'light'}`}
                  src={isDark ? previewItem.previewDark : previewItem.previewLight}
                  alt=""
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isDark ? 0.12 : 0.09 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover object-center"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-r from-[#fbf7f2] via-[#fbf7f2]/88 to-[#fbf7f2]/65 dark:from-[#0b0908] dark:via-[#0b0908]/88 dark:to-[#0b0908]/65" />
            </div>

            {/* Overlay Top Bar */}
            <div className="fixed inset-x-0 top-3 z-10 px-3 sm:top-4 sm:px-6 lg:px-10">
              <div className="mx-auto flex h-[3.75rem] max-w-[1380px] items-center justify-between px-4 sm:h-[4.1rem] sm:px-6">
                <BrandMonogram onClick={() => setMenuOpen(false)} />

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#eb610e] bg-[#eb610e] px-4 text-[0.82rem] font-semibold text-white shadow-[0_0_20px_rgba(235,97,14,0.4)] transition-transform duration-200 hover:scale-[1.02]"
                >
                  <span>Close</span>
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Center: Six Numbered Chapters */}
            <div className="mx-auto my-auto grid w-full max-w-[1280px] grid-cols-1 gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
              <nav aria-label="Chapters">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.04 }}
                  className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#5c5349] dark:text-[#b8ae9f]"
                >
                  <span className="text-[#eb610e]">/</span>
                  <span>Navigation</span>
                  <span className="h-px w-20 bg-[#14110e]/18 dark:bg-[#f4ede2]/18" />
                </motion.div>

                <ul className="flex flex-col divide-y divide-[#14110e]/10 border-y border-[#14110e]/10 dark:divide-[#f4ede2]/10 dark:border-[#f4ede2]/10">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = activeSection === item.id
                    return (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, x: -18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{
                          duration: 0.38,
                          delay: 0.05 + idx * 0.045,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <a
                          href={item.path}
                          onMouseEnter={() => setHoveredNavId(item.id)}
                          onFocus={() => setHoveredNavId(item.id)}
                          onClick={(e) => {
                            e.preventDefault()
                            handleSelectSection(item.id)
                          }}
                          aria-current={isActive ? 'location' : undefined}
                          className={`group flex items-center justify-between gap-4 py-3.5 transition-all duration-300 sm:py-4.5 ${
                            isActive ? 'pl-2 sm:pl-4' : 'hover:pl-2 sm:hover:pl-4'
                          }`}
                        >
                          <div className="flex items-baseline gap-4 sm:gap-7">
                            <span
                              className={`font-mono text-xs font-semibold tracking-widest transition-colors sm:text-sm ${
                                isActive
                                  ? 'text-[#eb610e]'
                                  : 'text-[#827669] group-hover:text-[#eb610e] dark:text-[#9e9385]'
                              }`}
                            >
                              {item.number}
                            </span>

                            <div>
                              <div className="flex items-center gap-3">
                                <span
                                  className={`font-serif text-[clamp(1.65rem,3.8vw,3rem)] font-bold italic leading-[1.08] tracking-[-0.02em] transition-colors duration-300 ${
                                    isActive
                                      ? 'text-[#eb610e]'
                                      : 'text-[#14110e] group-hover:text-[#eb610e] dark:text-[#f4ede2]'
                                  }`}
                                >
                                  {item.label}
                                </span>
                                {isActive && (
                                  <span className="rounded-full border border-[#eb610e]/40 bg-[#eb610e]/12 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-widest text-[#c34a06] dark:text-[#f4964c]">
                                    Current
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 text-xs text-[#6f6458] dark:text-[#9e9385] sm:text-[0.82rem]">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:h-11 sm:w-11 ${
                              isActive
                                ? 'border-[#eb610e] bg-[#eb610e] text-white'
                                : 'border-[#14110e]/15 text-[#14110e] group-hover:border-[#eb610e] group-hover:bg-[#eb610e] group-hover:text-white dark:border-[#f4ede2]/15 dark:text-[#f4ede2]'
                            }`}
                          >
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </a>
                      </motion.li>
                    )
                  })}
                </ul>
              </nav>

              {/* Right Column: Subtle Chapter Image Card */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.2 }}
                className="hidden flex-col gap-4 lg:flex"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#e6d3be] bg-[#f3eadf] dark:border-[#c9b498]/22 dark:bg-[#13100e]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={`frame-${previewItem.id}-${isDark ? 'dark' : 'light'}`}
                      src={isDark ? previewItem.previewDark : previewItem.previewLight}
                      alt={previewItem.label}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className={`h-full w-full ${
                        previewItem.id === 'about'
                          ? 'object-contain object-bottom pt-6'
                          : 'object-cover'
                      }`}
                    />
                  </AnimatePresence>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0b0a]/75 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-[#f4ede2]">
                    <div className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-[#f4964c]">
                      {previewItem.number}
                    </div>
                    <div className="mt-1 font-serif text-2xl font-bold italic">
                      {previewItem.label}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="mx-auto mt-8 flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 border-t border-[#14110e]/10 pt-5 text-xs text-[#6f6458] dark:border-[#f4ede2]/10 dark:text-[#8b8072]">
              <span>Parola, Jalgaon, Maharashtra · B.Tech AIML (TY) · RCPCOEP, Shirpur</span>
              <span className="font-mono">Press ESC to close</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
