import { useEffect } from 'react'
import {
  motion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

interface DigitColumnProps {
  mv: MotionValue<number>
  number: number
  height: number
}

function RollingDigit({ mv, number, height }: DigitColumnProps) {
  const y = useTransform(mv, (latest) => {
    const placeValue = latest % 10
    const offset = (10 + number - placeValue) % 10
    let memo = offset * height
    if (offset > 5) {
      memo -= 10 * height
    }
    return memo
  })

  return (
    <motion.span
      style={{ y, height }}
      className="absolute inset-0 flex items-center justify-center"
    >
      {number}
    </motion.span>
  )
}

interface DigitSlotProps {
  place: number
  value: number
  height: number
}

function DigitSlot({ place, value, height }: DigitSlotProps) {
  const valueRoundedToPlace = Math.floor(value / place) % 10
  const animatedValue = useSpring(valueRoundedToPlace, {
    stiffness: 180,
    damping: 26,
    mass: 0.7,
  })

  useEffect(() => {
    animatedValue.set(valueRoundedToPlace)
  }, [animatedValue, valueRoundedToPlace])

  return (
    <span
      style={{ height, width: '0.62em' }}
      className="relative inline-block overflow-hidden tabular-nums leading-none"
    >
      {DIGITS.map((d) => (
        <RollingDigit key={d} mv={animatedValue} number={d} height={height} />
      ))}
    </span>
  )
}

export interface CounterProps {
  value: number
  places?: number[]
  height?: number
  className?: string
  ariaLabel?: string
}

/**
 * React Bits — Counter
 * Smooth rolling-digit odometer animation powered by Framer Motion springs.
 */
export function Counter({
  value,
  places = [10, 1],
  height = 64,
  className = '',
  ariaLabel,
}: CounterProps) {
  return (
    <span
      aria-label={ariaLabel ?? String(value)}
      className={`inline-flex items-center justify-center overflow-hidden ${className}`}
      style={{ height }}
    >
      {places.map((place) => (
        <DigitSlot key={place} place={place} value={value} height={height} />
      ))}
    </span>
  )
}
