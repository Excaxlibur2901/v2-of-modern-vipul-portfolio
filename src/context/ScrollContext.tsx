import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { NAV_ITEMS, type SectionId } from '../data/about'

gsap.registerPlugin(ScrollTrigger)

type ProgressListener = (progress: number) => void

interface ScrollContextValue {
  lenis: Lenis | null
  activeSection: SectionId
  scrollProgressRef: MutableRefObject<number>
  subscribeProgress: (listener: ProgressListener) => () => void
  scrollToSection: (id: SectionId, options?: { immediate?: boolean; offset?: number }) => void
  pauseScroll: () => void
  resumeScroll: () => void
}

const ScrollContext = createContext<ScrollContextValue | null>(null)

export function useScrollController() {
  const ctx = useContext(ScrollContext)
  if (!ctx) {
    throw new Error('useScrollController must be used inside ScrollProvider')
  }
  return ctx
}

const SECTION_IDS: SectionId[] = NAV_ITEMS.map((item) => item.id)

export function ScrollProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)
  const [activeSection, setActiveSection] = useState<SectionId>('home')
  const scrollProgressRef = useRef<number>(0)
  const listenersRef = useRef<Set<ProgressListener>>(new Set())
  const activeSectionRef = useRef<SectionId>('home')

  const subscribeProgress = useCallback((listener: ProgressListener) => {
    listenersRef.current.add(listener)
    listener(scrollProgressRef.current)
    return () => {
      listenersRef.current.delete(listener)
    }
  }, [])

  const computeAndBroadcast = useCallback(() => {
    const doc = document.documentElement
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
    const raw = window.scrollY / maxScroll
    const clamped = Math.max(0, Math.min(1, raw))
    scrollProgressRef.current = clamped

    for (const listener of listenersRef.current) {
      listener(clamped)
    }

    // Active section detection anchored around upper-middle viewport focus line
    const focusY = window.innerHeight * 0.38
    let detected: SectionId = SECTION_IDS[0]

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id)
      if (!el) continue
      const rect = el.getBoundingClientRect()
      if (rect.top <= focusY) {
        detected = id
      }
    }

    // Near bottom of page -> ensure final Contact chapter activates cleanly
    if (clamped >= 0.96) {
      detected = 'contact'
    }

    if (detected !== activeSectionRef.current) {
      activeSectionRef.current = detected
      setActiveSection(detected)
    }
  }, [])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      const onScroll = () => computeAndBroadcast()
      computeAndBroadcast()
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll, { passive: true })
      return () => {
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onScroll)
      }
    }

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    })

    setLenis(instance)

    const onLenisScroll = () => {
      ScrollTrigger.update()
      computeAndBroadcast()
    }

    instance.on('scroll', onLenisScroll)

    const rafCallback = (time: number) => {
      instance.raf(time * 1000)
    }

    gsap.ticker.add(rafCallback)
    gsap.ticker.lagSmoothing(0)

    const onResize = () => {
      computeAndBroadcast()
      ScrollTrigger.refresh()
    }

    window.addEventListener('resize', onResize, { passive: true })
    computeAndBroadcast()

    // Initial hash or path jump support (e.g., #projects or /projects)
    const hashId = window.location.hash.replace('#', '') as SectionId
    const pathId = window.location.pathname.replace('/', '') as SectionId
    const initialTarget = SECTION_IDS.includes(hashId)
      ? hashId
      : SECTION_IDS.includes(pathId)
        ? pathId
        : null

    let initialTimer = 0
    if (initialTarget && initialTarget !== 'home') {
      initialTimer = window.setTimeout(() => {
        const el = document.getElementById(initialTarget)
        if (el) {
          instance.scrollTo(el, { immediate: true, offset: 0 })
          computeAndBroadcast()
        }
      }, 120)
    }

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh()
      computeAndBroadcast()
    }, 260)

    return () => {
      window.clearTimeout(initialTimer)
      window.clearTimeout(refreshTimer)
      window.removeEventListener('resize', onResize)
      gsap.ticker.remove(rafCallback)
      instance.destroy()
      setLenis(null)
    }
  }, [computeAndBroadcast])

  const scrollToSection = useCallback(
    (id: SectionId, options?: { immediate?: boolean; offset?: number }) => {
      const targetEl = document.getElementById(id)
      if (!targetEl) return

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const offset = options?.offset ?? 0

      if (window.history && window.location.hash !== `#${id}`) {
        window.history.replaceState(null, '', `#${id}`)
      }

      if (lenis && !prefersReducedMotion) {
        lenis.start()
        lenis.scrollTo(targetEl, {
          offset,
          immediate: options?.immediate ?? false,
          duration: 1.25,
        })
      } else {
        targetEl.scrollIntoView({
          behavior: prefersReducedMotion || options?.immediate ? 'auto' : 'smooth',
          block: 'start',
        })
      }
    },
    [lenis],
  )

  const pauseScroll = useCallback(() => {
    lenis?.stop()
  }, [lenis])

  const resumeScroll = useCallback(() => {
    lenis?.start()
  }, [lenis])

  return (
    <ScrollContext.Provider
      value={{
        lenis,
        activeSection,
        scrollProgressRef,
        subscribeProgress,
        scrollToSection,
        pauseScroll,
        resumeScroll,
      }}
    >
      {children}
    </ScrollContext.Provider>
  )
}
