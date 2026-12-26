import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown } from 'lucide-react'
import type { TransitionVariant } from '../../data/sectionTransitions'

gsap.registerPlugin(ScrollTrigger)

export interface ScrollExpandProps {
  children: ReactNode
  eyebrow?: string
  title?: string
  scrollHint?: string
  variant?: TransitionVariant
  /** Starting scale on desktop (0.35 – 0.65). Default 0.46 */
  startScale?: number
  /** Starting border radius in px. Default 28 */
  startRadius?: number
  /** Ending border radius in px. Default 0 */
  endRadius?: number
  /** Scroll distance in viewport heights to complete expansion. Default 0.9 */
  scrollDistance?: number
  /** Disable animation and render children normally */
  enabled?: boolean
  className?: string
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function getVariantTransforms(variant: TransitionVariant, p: number) {
  switch (variant) {
    case 'frame':
      return {
        rotateX: lerp(4.5, 0, p),
        rotateY: 0,
        extraX: 0,
        extraY: 0,
      }
    case 'perspective':
      return {
        rotateX: lerp(3.2, 0, p),
        rotateY: lerp(-3.8, 0, p),
        extraX: lerp(18, 0, p),
        extraY: 0,
      }
    case 'horizon':
      return {
        rotateX: lerp(5.5, 0, p),
        rotateY: 0,
        extraX: 0,
        extraY: lerp(28, 0, p),
      }
    case 'emerge':
      return {
        rotateX: lerp(3.5, 0, p),
        rotateY: lerp(3.4, 0, p),
        extraX: lerp(-16, 0, p),
        extraY: lerp(16, 0, p),
      }
  }
}

/**
 * React Bits — ScrollExpand (Real Component Edition)
 * Mounts the target section ONCE in normal document flow.
 * Uses GSAP ScrollTrigger pin + scrub to shrink the section into a centered,
 * rounded, depth-framed miniature preview at progress=0 and smoothly expand it
 * to its exact full-size, unclipped, interactive state at progress=1 before unpinning.
 */
export function ScrollExpand({
  children,
  eyebrow,
  title,
  scrollHint = 'Scroll to expand',
  variant = 'frame',
  startScale = 0.46,
  startRadius = 28,
  endRadius = 0,
  scrollDistance = 0.9,
  enabled = true,
  className = '',
}: ScrollExpandProps) {
  const outerRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const frameShadowRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const outer = outerRef.current
    const stage = stageRef.current
    if (!outer || !stage || !enabled) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) {
      stage.style.transform = ''
      stage.style.clipPath = ''
      stage.style.pointerEvents = 'auto'
      return
    }

    const applyProgress = (rawP: number) => {
      const p = clamp01(rawP)
      const vh = window.innerHeight || 800
      const isMobile = window.innerWidth < 768
      const initialScale = isMobile ? Math.min(0.76, startScale + 0.26) : startScale

      const currentScale = lerp(initialScale, 1, p)
      const currentRadius = lerp(startRadius, endRadius, p)
      const { rotateX, rotateY, extraX, extraY } = getVariantTransforms(variant, p)

      const previewClipHeight = Math.round(vh * (isMobile ? 0.72 : 1.18))
      const scaledHeight = previewClipHeight * currentScale
      const targetTopY = Math.max(24, (vh - scaledHeight) / 2)
      const currentY = lerp(targetTopY, 0, p) + (isMobile ? 0 : extraY)
      const currentX = isMobile ? 0 : extraX

      const totalHeight = stage.offsetHeight || vh
      const bottomInset = Math.max(0, totalHeight - previewClipHeight) * (1 - p)

      stage.style.transformOrigin = '50% 0%'
      stage.style.transform =
        p >= 0.999
          ? 'none'
          : `perspective(1400px) translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) scale(${currentScale.toFixed(4)}) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`

      stage.style.clipPath =
        p >= 0.995
          ? 'none'
          : `inset(0px 0px ${bottomInset.toFixed(1)}px 0px round ${currentRadius.toFixed(1)}px)`

      stage.style.pointerEvents = p >= 0.96 ? 'auto' : 'none'

      if (frameShadowRef.current) {
        const frameFade = 1 - clamp01((p - 0.75) / 0.25)
        frameShadowRef.current.style.opacity = `${frameFade}`
        frameShadowRef.current.style.width = `${stage.offsetWidth * currentScale}px`
        frameShadowRef.current.style.height = `${Math.min(totalHeight, previewClipHeight) * currentScale}px`
        frameShadowRef.current.style.transform = `translate3d(calc(-50% + ${currentX.toFixed(1)}px), ${currentY.toFixed(1)}px, 0)`
        frameShadowRef.current.style.borderRadius = `${currentRadius}px`
      }

      if (headerRef.current) {
        const headerFade = 1 - clamp01(p * 2.4)
        headerRef.current.style.opacity = `${headerFade}`
        headerRef.current.style.transform = `translate3d(0, ${lerp(0, -24, p)}px, 0)`
      }

      if (hintRef.current) {
        const hintFade = 1 - clamp01(p * 3.0)
        const hintY = targetTopY + Math.min(totalHeight, previewClipHeight) * currentScale + 18
        hintRef.current.style.opacity = `${hintFade}`
        hintRef.current.style.transform = `translate3d(-50%, ${hintY + lerp(0, 10, p)}px, 0)`
      }
    }

    applyProgress(0)

    const trigger = ScrollTrigger.create({
      trigger: outer,
      start: 'top top',
      end: () => `+=${Math.round(window.innerHeight * scrollDistance)}`,
      pin: outer,
      pinSpacing: true,
      scrub: 0.55,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        applyProgress(self.progress)
      },
      onRefresh: (self) => {
        applyProgress(self.progress)
      },
    })

    return () => {
      trigger.kill()
      stage.style.transform = ''
      stage.style.clipPath = ''
      stage.style.pointerEvents = 'auto'
    }
  }, [enabled, variant, startScale, startRadius, endRadius, scrollDistance])

  return (
    <div ref={outerRef} className={`relative w-full overflow-x-clip ${className}`}>
      <div
        ref={frameShadowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 z-30 border border-[#14110e]/16 shadow-[0_32px_90px_-22px_rgba(20,17,14,0.34),0_0_0_1px_rgba(235,97,14,0.12)] dark:border-[#f4ede2]/18 dark:shadow-[0_36px_96px_-20px_rgba(0,0,0,0.85),0_0_0_1px_rgba(249,115,22,0.16)]"
      />

      {(eyebrow || title) && (
        <div
          ref={headerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 z-20 flex flex-col items-center px-6 text-center sm:top-8"
        >
          {eyebrow && (
            <span className="inline-flex items-center gap-2 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-[#c34a06] dark:text-[#fb923c]">
              <span className="h-px w-5 bg-[#eb610e]/60 dark:bg-[#fb923c]/60" />
              {eyebrow}
              <span className="h-px w-5 bg-[#eb610e]/60 dark:bg-[#fb923c]/60" />
            </span>
          )}
          {title && (
            <p className="mt-1.5 font-serif text-[clamp(1.4rem,2.8vw,2.1rem)] font-bold leading-tight tracking-[-0.02em] text-[#14110e] dark:text-[#f8f3ec]">
              {title}
            </p>
          )}
        </div>
      )}

      <div ref={stageRef} className="relative w-full will-change-transform">
        {children}
      </div>

      {scrollHint && (
        <div
          ref={hintRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 z-30 hidden items-center gap-2 rounded-full border border-[#14110e]/10 bg-[#FFFDF9]/80 px-3.5 py-1.5 font-mono text-[0.64rem] font-medium uppercase tracking-[0.16em] text-[#4a4138] backdrop-blur-md dark:border-[#f4ede2]/14 dark:bg-[#14110f]/78 dark:text-[#d8cdc0] md:inline-flex"
        >
          <span>{scrollHint}</span>
          <ArrowDown className="h-3 w-3 animate-bounce text-[#eb610e] dark:text-[#fb923c]" />
        </div>
      )}
    </div>
  )
}

export default ScrollExpand
