import { type ReactNode, type MouseEvent, useRef } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  type PanInfo,
} from 'framer-motion'

export interface CardSwapProps<T> {
  items: T[]
  activeIndex: number
  onChangeIndex: (index: number) => void
  renderCard: (item: T, index: number, offset: number, isActive: boolean) => ReactNode
  getKey: (item: T, index: number) => string
  className?: string
}

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex
  const half = total / 2
  while (diff > half) diff -= total
  while (diff < -half) diff += total
  return diff
}

/**
 * 3D Spatial Depth Carousel — React Bits Card Swap & Circular Gallery inspired.
 * Features:
 * - True Z-space depth & curved cylindrical arc
 * - Live drag feedback with spring inertia & momentum snap
 * - Restrained cursor-driven 3D tilt on the active slide
 * - Smooth clip-path mask settle & scale morph during focus transitions
 * - Zero autoplay timer: driven strictly by Asia/Kolkata time or user navigation
 */
export function CardSwap<T>({
  items,
  activeIndex,
  onChangeIndex,
  renderCard,
  getKey,
  className = '',
}: CardSwapProps<T>) {
  const stageRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const total = items.length

  // Live horizontal drag offset synced across the entire 3D arc
  const dragX = useMotionValue(0)
  const smoothDragX = useSpring(dragX, {
    stiffness: 260,
    damping: 30,
    mass: 0.7,
  })

  // Restrained cursor-driven 3D tilt strictly for the active foreground card
  const rawTiltX = useMotionValue(0)
  const rawTiltY = useMotionValue(0)
  const tiltX = useSpring(rawTiltX, { stiffness: 200, damping: 24, mass: 0.6 })
  const tiltY = useSpring(rawTiltY, { stiffness: 200, damping: 24, mass: 0.6 })

  const stepBy = (delta: number) => {
    const next = (activeIndex + delta + total) % total
    onChangeIndex(next)
  }

  const handleStageMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    rawTiltY.set(nx * 5.2)
    rawTiltX.set(-ny * 3.8)
  }

  const handleStageMouseLeave = () => {
    rawTiltX.set(0)
    rawTiltY.set(0)
  }

  const handlePan = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    // Clamp live drag response for taut physical feel
    const clamped = Math.max(-140, Math.min(140, info.offset.x))
    dragX.set(clamped * 0.48)
  }

  const handlePanEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    dragX.set(0)
    const swipeThreshold = 42
    const velocityThreshold = 260

    if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
      stepBy(1)
    } else if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
      stepBy(-1)
    }
  }

  return (
    <motion.div
      ref={stageRef}
      onMouseMove={handleStageMouseMove}
      onMouseLeave={handleStageMouseLeave}
      onPan={handlePan}
      onPanEnd={handlePanEnd}
      className={`relative flex w-full touch-pan-y select-none items-center justify-center overflow-hidden ${className}`}
      style={{
        perspective: 1400,
        perspectiveOrigin: '50% 50%',
      }}
    >
      <div
        className="relative flex h-[222px] w-full items-center justify-center sm:h-[238px]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {items.map((item, idx) => {
          const offset = getCircularOffset(idx, activeIndex, total)
          const absOffset = Math.abs(offset)
          const isActive = offset === 0

          // Curved 3D cylindrical depth coordinates
          const x =
            offset === 0
              ? '0%'
              : offset === -1
                ? '-50%'
                : offset === 1
                  ? '50%'
                  : offset < 0
                    ? '-76%'
                    : '76%'

          const z = isActive
            ? 56
            : absOffset === 1
              ? -115
              : -245

          const scale = isActive
            ? 1
            : absOffset === 1
              ? 0.85
              : 0.7

          const rotateY = prefersReducedMotion
            ? 0
            : isActive
              ? 0
              : offset < 0
                ? 24
                : -24

          const rotateZ = prefersReducedMotion
            ? 0
            : isActive
              ? 0
              : offset < 0
                ? -1.2
                : 1.2

          const opacity = isActive
            ? 1
            : absOffset === 1
              ? 0.64
              : 0.24

          const blurPx = prefersReducedMotion
            ? 0
            : isActive
              ? 0
              : absOffset === 1
                ? 0.6
                : 2.2

          const zIndex = isActive ? 30 : absOffset === 1 ? 20 : 10

          return (
            <motion.div
              key={getKey(item, idx)}
              initial={false}
              animate={{
                x,
                z: prefersReducedMotion ? 0 : z,
                scale,
                rotateY,
                rotateZ,
                opacity,
                filter: `blur(${blurPx}px) brightness(${isActive ? 1 : absOffset === 1 ? 0.9 : 0.78})`,
              }}
              transition={{
                type: 'spring',
                stiffness: 235,
                damping: 27,
                mass: 0.86,
              }}
              onClick={() => {
                if (!isActive) onChangeIndex(idx)
              }}
              style={{
                zIndex,
                transformStyle: 'preserve-3d',
                willChange: 'transform, opacity',
              }}
              className={`absolute mx-auto w-[86%] max-w-[520px] sm:w-[70%] lg:w-[66%] ${
                isActive ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
              }`}
            >
              {/* Inner tilt + live drag wrapper keeps layout transitions silky smooth */}
              <motion.div
                style={{
                  x: smoothDragX,
                  rotateX: isActive && !prefersReducedMotion ? tiltX : 0,
                  rotateY: isActive && !prefersReducedMotion ? tiltY : 0,
                  transformStyle: 'preserve-3d',
                }}
              >
                {renderCard(item, idx, offset, isActive)}
              </motion.div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
