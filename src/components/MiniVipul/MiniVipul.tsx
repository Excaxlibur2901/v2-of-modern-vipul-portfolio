import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useScrollController } from '../../context/ScrollContext'
import { useTheme } from '../../context/ThemeContext'
import type { SectionId } from '../../data/about'
import {
  MINI_VIPUL_BASE_ASSETS,
  MINI_VIPUL_POSE_ASSETS,
  SECTION_COMPANION_PROFILES,
  type CompanionEdge,
  type VerticalPlacement,
} from './miniVipulAssets'
import { getMiniVipulBoxDimensions, MiniVipulMotion } from './MiniVipulMotion'
import { MiniVipulPanel } from './MiniVipulPanel'
import { SpeechBubble } from './SpeechBubble'
import './miniVipul.css'

interface CustomPosition {
  x: number
  bottom: number
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val))
}

export function MiniVipul() {
  const { activeSection, scrollToSection, subscribeProgress } = useScrollController()
  const { isDark } = useTheme()
  const reducedMotion = Boolean(useReducedMotion())

  const [viewport, setViewport] = useState<{ width: number; height: number }>(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1280,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  }))
  const [isHovered, setIsHovered] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [isPanelOpen, setIsPanelOpen] = useState(false)
  const [customPos, setCustomPos] = useState<CustomPosition | null>(null)
  const [sectionBubble, setSectionBubble] = useState<string | null>(null)
  const [scrollBobY, setScrollBobY] = useState(0)
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0, rotate: 0 })

  const rootRef = useRef<HTMLDivElement>(null)
  const bubbleTimerRef = useRef<number | null>(null)
  const lastSectionRef = useRef<SectionId | null>(null)
  const lastProgressRef = useRef(0)
  const suppressClickRef = useRef(false)
  const dragSessionRef = useRef<{
    pointerId: number
    startClientX: number
    startClientY: number
    startX: number
    startBottom: number
    moved: boolean
  } | null>(null)

  const isMobile = viewport.width < 640
  const isTablet = viewport.width >= 640 && viewport.width < 1024
  const compact = isMobile || isTablet

  const profile = SECTION_COMPANION_PROFILES[activeSection] ?? SECTION_COMPANION_PROFILES.home
  const poseDims = getMiniVipulBoxDimensions(profile.pose, compact)

  const slotWidth = compact ? 92 : 120
  const slotHeight = poseDims.height + 16
  const horizontalMargin = isMobile ? 12 : isTablet ? 18 : 28
  const minBottomMargin = isMobile ? 12 : isTablet ? 16 : 20

  const autoEdge: CompanionEdge = useMemo(() => {
    if (isMobile) {
      return activeSection === 'contact' ? 'left' : 'right'
    }
    return profile.edge
  }, [activeSection, isMobile, profile.edge])

  const autoX =
    autoEdge === 'left'
      ? horizontalMargin
      : Math.max(horizontalMargin, viewport.width - slotWidth - horizontalMargin)
  const autoBottom = isMobile ? 12 : isTablet ? 18 : profile.desktopBottomPx

  const maxX = Math.max(horizontalMargin, viewport.width - slotWidth - horizontalMargin)
  const maxBottom = Math.max(minBottomMargin, viewport.height - slotHeight - 24)

  const currentX = customPos ? clamp(customPos.x, horizontalMargin, maxX) : autoX
  const currentBottom = customPos ? clamp(customPos.bottom, minBottomMargin, maxBottom) : autoBottom

  const activeEdge: CompanionEdge =
    currentX + slotWidth / 2 < viewport.width / 2 ? 'left' : 'right'

  const topSpace = viewport.height - currentBottom - slotHeight
  const bubbleVerticalPlacement: VerticalPlacement = topSpace < 76 ? 'bottom' : 'top'
  const panelVerticalPlacement: VerticalPlacement = topSpace < 290 ? 'bottom' : 'top'

  // Track viewport size cleanly so dragged or edge-pinned coordinates stay inside bounds
  useEffect(() => {
    const onResize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      setViewport({ width, height })
    }
    onResize()
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Preload section sprites cleanly on idle
  useEffect(() => {
    const urls = [
      ...Object.values(MINI_VIPUL_BASE_ASSETS),
      ...Object.values(MINI_VIPUL_POSE_ASSETS),
    ].map((item) => item.path)

    const preload = () => {
      urls.forEach((src) => {
        const img = new Image()
        img.decoding = 'async'
        img.src = src
      })
    }

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(preload, { timeout: 2000 })
      return () => window.cancelIdleCallback(id)
    }
    const t = globalThis.setTimeout(preload, 700)
    return () => globalThis.clearTimeout(t)
  }, [])

  // Subtle scroll-linked micro-float while scrolling between sections
  useEffect(() => {
    if (reducedMotion || isDragging) {
      setScrollBobY(0)
      return
    }
    let resetTimer: number | null = null
    const unsubscribe = subscribeProgress((progress) => {
      const delta = progress - lastProgressRef.current
      lastProgressRef.current = progress
      if (Math.abs(delta) < 0.0005) return

      const clamped = clamp(delta * 900, -7, 7)
      setScrollBobY(clamped)
      if (resetTimer) window.clearTimeout(resetTimer)
      resetTimer = window.setTimeout(() => setScrollBobY(0), 180)
    })
    return () => {
      unsubscribe()
      if (resetTimer) window.clearTimeout(resetTimer)
    }
  }, [isDragging, reducedMotion, subscribeProgress])

  // Show section message bubble briefly when entering a section
  useEffect(() => {
    if (lastSectionRef.current === null) {
      lastSectionRef.current = activeSection
      return
    }
    if (lastSectionRef.current === activeSection) return
    lastSectionRef.current = activeSection

    if (isPanelOpen || activeSection === 'home') {
      setSectionBubble(null)
      return
    }

    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current)
    const delayShow = window.setTimeout(() => {
      setSectionBubble(profile.speechBubble)
      bubbleTimerRef.current = window.setTimeout(() => {
        setSectionBubble(null)
      }, 3400)
    }, 260)

    return () => {
      window.clearTimeout(delayShow)
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current)
    }
  }, [activeSection, isPanelOpen, profile.speechBubble])

  // Click outside & Escape key close panel
  useEffect(() => {
    if (!isPanelOpen) return
    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (target && rootRef.current && !rootRef.current.contains(target)) {
        setIsPanelOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsPanelOpen(false)
    }
    document.addEventListener('click', onDocumentClick)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('click', onDocumentClick)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isPanelOpen])

  // Gentle cursor tracking on desktop when not dragging
  useEffect(() => {
    if (reducedMotion || isMobile || isDragging) {
      setPointerOffset({ x: 0, y: 0, rotate: 0 })
      return
    }

    const onMouseMove = (e: MouseEvent) => {
      if (!rootRef.current) return
      const rect = rootRef.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = clamp((e.clientX - cx) / 360, -1, 1)
      const dy = clamp((e.clientY - cy) / 360, -1, 1)
      setPointerOffset({
        x: dx * 4,
        y: dy * 2.5,
        rotate: dx * 3.5,
      })
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [isDragging, isMobile, reducedMotion])

  // Clean up bubble timer on unmount
  useEffect(() => {
    return () => {
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current)
    }
  }, [])

  // Pointer dragging across the viewport
  const endDrag = useCallback(() => {
    const session = dragSessionRef.current
    if (!session) return
    if (session.moved) {
      suppressClickRef.current = true
      window.setTimeout(() => {
        suppressClickRef.current = false
      }, 80)
    }
    dragSessionRef.current = null
    setIsDragging(false)
  }, [])

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const session = dragSessionRef.current
      if (!session || e.pointerId !== session.pointerId) return

      const dx = e.clientX - session.startClientX
      const dy = e.clientY - session.startClientY

      if (!session.moved && Math.hypot(dx, dy) > 6) {
        session.moved = true
        setIsDragging(true)
        setIsPanelOpen(false)
      }

      if (session.moved) {
        const nextX = clamp(session.startX + dx, horizontalMargin, maxX)
        const nextBottom = clamp(session.startBottom - dy, minBottomMargin, maxBottom)
        setCustomPos({ x: nextX, bottom: nextBottom })
      }
    }

    const onPointerUp = (e: PointerEvent) => {
      const session = dragSessionRef.current
      if (!session || e.pointerId !== session.pointerId) return
      endDrag()
    }

    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
    }
  }, [endDrag, horizontalMargin, maxBottom, maxX, minBottomMargin])

  const handlePointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    dragSessionRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startX: currentX,
      startBottom: currentBottom,
      moved: false,
    }
  }

  const handleButtonClick = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false
      return
    }
    setIsPanelOpen((prev) => {
      const next = !prev
      if (next) setSectionBubble(null)
      return next
    })
  }

  const handleNavigate = (id: SectionId) => {
    setIsPanelOpen(false)
    scrollToSection(id)
  }

  const handleResetPosition = () => {
    setCustomPos(null)
  }

  const activeBubble: string | null = useMemo(() => {
    if (isPanelOpen || isDragging) return null
    if (isHovered) return profile.speechBubble
    return sectionBubble
  }, [isDragging, isHovered, isPanelOpen, profile.speechBubble, sectionBubble])

  return (
    <div
      aria-label="Mini Vipul interactive companion layer"
      className="pointer-events-none fixed inset-x-0 top-0 bottom-0 z-40 overflow-hidden"
    >
      <motion.div
        ref={rootRef}
        style={{ width: slotWidth }}
        animate={{
          x: currentX,
          y: -currentBottom + (reducedMotion || isDragging ? 0 : scrollBobY),
        }}
        transition={
          isDragging
            ? { duration: 0 }
            : reducedMotion
              ? { duration: 0.01 }
              : { type: 'spring', stiffness: 120, damping: 22, mass: 0.9 }
        }
        className="pointer-events-auto absolute bottom-0 left-0 flex flex-col items-center"
      >
        <div className="relative flex flex-col items-center">
          <SpeechBubble
            message={activeBubble}
            edge={activeEdge}
            verticalPlacement={bubbleVerticalPlacement}
            isDark={isDark}
            compact={compact}
            reducedMotion={reducedMotion}
          />

          <MiniVipulPanel
            isOpen={isPanelOpen}
            activeSection={activeSection}
            hasCustomPosition={customPos !== null}
            onResetPosition={handleResetPosition}
            onNavigate={handleNavigate}
            onClose={() => setIsPanelOpen(false)}
            edge={activeEdge}
            verticalPlacement={panelVerticalPlacement}
            isDark={isDark}
            reducedMotion={reducedMotion}
          />

          <button
            type="button"
            onPointerDown={handlePointerDown}
            onClick={handleButtonClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            title="Drag to move · Click for quick navigation"
            aria-expanded={isPanelOpen}
            aria-label={
              isPanelOpen
                ? 'Close Mini Vipul navigation panel'
                : `Mini Vipul (${profile.title}). Drag anywhere to move or click for quick navigation`
            }
            className={`group relative flex touch-none select-none flex-col items-center rounded-2xl p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B21] focus-visible:ring-offset-2 ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            <MiniVipulMotion
              selection={profile.pose}
              isDark={isDark}
              pointerOffset={pointerOffset}
              compact={compact}
              reducedMotion={reducedMotion}
              isHovered={isHovered}
              isDragging={isDragging}
              isPanelOpen={isPanelOpen}
            />
          </button>
        </div>
      </motion.div>
    </div>
  )
}
