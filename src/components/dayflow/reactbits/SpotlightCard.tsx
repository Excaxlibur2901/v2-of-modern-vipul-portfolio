import {
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
  type CSSProperties,
} from 'react'

export interface SpotlightCardProps {
  children: ReactNode
  className?: string
  spotlightColor?: string
  borderSpotlightColor?: string
  style?: CSSProperties
  active?: boolean
}

/**
 * React Bits — SpotlightCard
 * Restrained cursor-following radial spotlight with subtle rim illumination.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(243, 107, 33, 0.16)',
  borderSpotlightColor = 'rgba(243, 107, 33, 0.42)',
  style,
  active = true,
}: SpotlightCardProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!active || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  const handleMouseEnter = () => {
    if (!active) return
    setOpacity(1)
  }

  const handleMouseLeave = () => {
    setOpacity(0)
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Inner soft radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-500 ease-out"
        style={{
          opacity: active ? opacity : 0,
          background: `radial-gradient(280px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 72%)`,
        }}
      />

      {/* Subtle border highlight catching the cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] rounded-[inherit] transition-opacity duration-500 ease-out"
        style={{
          opacity: active ? opacity : 0,
          padding: '1px',
          background: `radial-gradient(190px circle at ${position.x}px ${position.y}px, ${borderSpotlightColor}, transparent 68%)`,
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      <div className="relative z-[3] h-full w-full">{children}</div>
    </div>
  )
}
