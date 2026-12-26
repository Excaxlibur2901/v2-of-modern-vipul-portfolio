import { useEffect, useRef, type MutableRefObject } from 'react'
import { useTheme } from '../../context/ThemeContext'

interface Mote {
  x: number
  y: number
  depth: number
  radius: number
  speedY: number
  speedX: number
  opacity: number
  warmthIndex: number
  phase: number
}

interface Star {
  xRatio: number
  yRatio: number
  radius: number
  opacity: number
  twinkleSpeed: number
  phase: number
  tint: string
}

interface DistantBird {
  xRatio: number
  yRatio: number
  span: number
  speed: number
  flapSpeed: number
  phase: number
  opacity: number
}

interface AtmosphereCanvasProps {
  scrollProgressRef?: MutableRefObject<number>
}

export function AtmosphereCanvas({ scrollProgressRef }: AtmosphereCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const { isDark } = useTheme()
  const isDarkRef = useRef(isDark)
  isDarkRef.current = isDark

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let animationFrameId = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const isMobile = window.innerWidth < 768
    const moteCount = isMobile ? 10 : 20
    const starCount = isMobile ? 55 : 115
    const birdCount = isMobile ? 4 : 6

    const birds: DistantBird[] = Array.from({ length: birdCount }, (_, i) => ({
      xRatio: 0.15 + i * 0.065 + Math.random() * 0.03,
      yRatio: 0.16 + (i % 3) * 0.035 + Math.random() * 0.02,
      span: 4.5 + (i % 3) * 1.4,
      speed: 0.00018 + (i % 3) * 0.00004,
      flapSpeed: 3.1 + (i % 3) * 0.45,
      phase: i * 1.15,
      opacity: 0.34 + (i % 2) * 0.14,
    }))

    const motes: Mote[] = Array.from({ length: moteCount }, (_, i) => {
      const depth = 0.35 + Math.random() * 0.65
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        depth,
        radius: (0.75 + Math.random() * 1.35) * depth,
        speedY: (0.06 + Math.random() * 0.14) * depth,
        speedX: (0.04 + Math.random() * 0.12) * depth,
        opacity: (0.1 + Math.random() * 0.18) * (0.6 + depth * 0.4),
        warmthIndex: i % 3,
        phase: Math.random() * Math.PI * 2,
      }
    })

    // Natural sky distribution: denser higher up, fading near horizon
    const tints = ['235, 242, 255', '255, 245, 232', '205, 224, 255']
    const stars: Star[] = Array.from({ length: starCount }, (_, i) => ({
      xRatio: Math.random(),
      yRatio: Math.pow(Math.random(), 1.3) * 0.72,
      radius: i % 11 === 0 ? 1.45 : 0.45 + Math.random() * 0.85,
      opacity: i % 11 === 0 ? 0.88 : 0.25 + Math.random() * 0.55,
      twinkleSpeed: 0.7 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      tint: tints[i % tints.length],
    }))

    let tick = 0
    const drawFrame = (animate: boolean) => {
      if (animate) tick += 0.0085
      ctx.clearRect(0, 0, width, height)

      const dark = isDarkRef.current
      const p = scrollProgressRef?.current ?? 0

      // 1. Dark Mode: Stars appear faintly in Twilight (~0.36), strengthen in Blue Hour (~0.62) & Midnight (0.85+)
      if (dark && p > 0.34) {
        const starVisibility = Math.min(1, Math.max(0, (p - 0.34) / 0.5))
        for (const s of stars) {
          const twinkle = animate
            ? 0.58 + 0.42 * Math.sin(tick * s.twinkleSpeed + s.phase)
            : 0.82
          const alpha = s.opacity * starVisibility * twinkle * 0.88
          if (alpha <= 0.01) continue
          const sx = s.xRatio * width
          const sy = s.yRatio * height
          ctx.beginPath()
          ctx.arc(sx, sy, s.radius, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${s.tint}, ${alpha.toFixed(3)})`
          ctx.fill()
        }
      }

      // 1b. Light Mode: Occasional subtle distant birds gliding across sunrise/morning sky
      if (!dark && p > 0.1 && p < 0.76) {
        const enterAlpha = Math.min(1, Math.max(0, (p - 0.1) / 0.12))
        const exitAlpha = 1 - Math.min(1, Math.max(0, (p - 0.58) / 0.18))
        const birdVisibility = enterAlpha * exitAlpha

        if (birdVisibility > 0.02) {
          ctx.lineCap = 'round'
          for (const b of birds) {
            if (animate) {
              b.xRatio += b.speed
              if (b.xRatio > 1.08) b.xRatio = -0.08
            }
            const bx = b.xRatio * width
            const by = (b.yRatio + Math.sin(tick * 0.7 + b.phase) * 0.006) * height
            const flap = animate
              ? Math.sin(tick * b.flapSpeed + b.phase) * (b.span * 0.42)
              : -b.span * 0.25

            ctx.beginPath()
            ctx.moveTo(bx - b.span, by + flap)
            ctx.quadraticCurveTo(bx - b.span * 0.45, by - Math.abs(flap) * 0.55 - 1.2, bx, by)
            ctx.quadraticCurveTo(
              bx + b.span * 0.45,
              by - Math.abs(flap) * 0.55 - 1.2,
              bx + b.span,
              by + flap,
            )
            ctx.strokeStyle = `rgba(42, 62, 86, ${(b.opacity * birdVisibility).toFixed(3)})`
            ctx.lineWidth = 1.15
            ctx.stroke()
          }
        }
      }

      // 2. Subtle atmospheric motes / dusk embers
      const coolFactor = dark ? Math.min(1, Math.max(0, (p - 0.22) / 0.65)) : 0
      for (const m of motes) {
        if (animate) {
          m.y -= m.speedY
          m.x += m.speedX + Math.sin(tick + m.phase) * (0.1 * m.depth)

          if (m.y < -12) {
            m.y = height + 10
            m.x = Math.random() * width
          }
          if (m.x < -12) m.x = width + 10
          if (m.x > width + 12) m.x = -10
        }

        const twinkle = animate ? 0.62 + Math.sin(tick * 1.6 + m.phase) * 0.38 : 0.8
        const baseAlpha = m.opacity * twinkle * (dark ? 0.95 - coolFactor * 0.38 : 0.58)

        let r = 235
        let g = 97
        let b = 14
        if (m.warmthIndex === 1) {
          r = 244
          g = 152
          b = 74
        } else if (m.warmthIndex === 2) {
          r = 255
          g = 224
          b = 184
        }

        if (coolFactor > 0) {
          r = Math.round(r + (200 - r) * coolFactor)
          g = Math.round(g + (218 - g) * coolFactor)
          b = Math.round(b + (252 - b) * coolFactor)
        }

        ctx.beginPath()
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(0.35, baseAlpha).toFixed(3)})`
        ctx.fill()
      }

      if (animate) {
        animationFrameId = window.requestAnimationFrame(() => drawFrame(true))
      }
    }

    const onReducedResize = () => {
      resize()
      drawFrame(false)
    }

    if (prefersReducedMotion) {
      drawFrame(false)
      const onScroll = () => drawFrame(false)
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onReducedResize)
      return () => {
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onReducedResize)
      }
    }

    animationFrameId = window.requestAnimationFrame(() => drawFrame(true))
    window.addEventListener('resize', resize, { passive: true })

    return () => {
      window.cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resize)
    }
  }, [scrollProgressRef])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[3] h-full w-full opacity-90"
    />
  )
}
