import {
  BedDouble,
  Code2,
  Coffee,
  Dumbbell,
  GraduationCap,
  Moon,
} from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import type { ActivitySlot } from '../../data/dayFlow'
import { useTheme } from '../../context/ThemeContext'
import { SpotlightCard } from './reactbits/SpotlightCard'

interface ActivityCardProps {
  slot: ActivitySlot
  isFocused: boolean
  isLiveNow: boolean
  liveProgress: number
}

function renderIcon(icon: ActivitySlot['icons'][number], className: string) {
  switch (icon) {
    case 'bed':
      return <BedDouble className={className} strokeWidth={1.85} />
    case 'coffee':
      return <Coffee className={className} strokeWidth={1.85} />
    case 'graduation-cap':
      return <GraduationCap className={className} strokeWidth={1.85} />
    case 'dumbbell':
      return <Dumbbell className={className} strokeWidth={1.85} />
    case 'code':
      return <Code2 className={className} strokeWidth={1.85} />
    case 'moon':
      return <Moon className={className} strokeWidth={1.85} />
  }
}

export function ActivityCard({
  slot,
  isFocused,
  isLiveNow,
  liveProgress,
}: ActivityCardProps) {
  const { isDark } = useTheme()
  const prefersReducedMotion = useReducedMotion()
  const accent = isDark ? slot.accentDark : slot.accentLight
  const imageSrc = isDark && slot.thumbnailDarkSrc ? slot.thumbnailDarkSrc : slot.thumbnailSrc

  const borderClass = isFocused
    ? isLiveNow
      ? 'border-[#eb610e]/50 shadow-[0_20px_48px_-18px_rgba(235,97,14,0.3),0_0_0_1px_rgba(249,115,22,0.2)] dark:border-[#fb923c]/50 dark:shadow-[0_24px_56px_-18px_rgba(249,115,22,0.32),0_0_0_1px_rgba(251,146,60,0.22)]'
      : 'border-[#14110e]/16 shadow-[0_18px_42px_-20px_rgba(20,17,14,0.22)] dark:border-[#f4ede2]/20 dark:shadow-[0_22px_50px_-20px_rgba(0,0,0,0.72)]'
    : 'border-[#14110e]/10 shadow-[0_12px_28px_-18px_rgba(20,17,14,0.16)] dark:border-[#f4ede2]/12'

  return (
    <motion.div
      whileHover={
        isFocused && !prefersReducedMotion
          ? { scale: 1.022, y: -2 }
          : undefined
      }
      transition={{ type: 'spring', stiffness: 280, damping: 26, mass: 0.72 }}
      className="relative w-full"
    >
      <SpotlightCard
        active={isFocused}
        spotlightColor={isDark ? `${accent}24` : `${accent}16`}
        borderSpotlightColor={isDark ? `${accent}70` : `${accent}55`}
        className={`h-[218px] w-full rounded-[22px] border transition-colors duration-500 sm:h-[234px] ${borderClass}`}
      >
        {/* Full-bleed Horizontal Media */}
        <div className="group relative h-full w-full overflow-hidden rounded-[21px]">
          <img
            src={imageSrc}
            alt={slot.title}
            draggable={false}
            style={{ objectPosition: slot.objectPosition ?? 'center center' }}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />

          {/* Subtle horizontal gradient for readability without obscuring artwork */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FFF8F2]/42 via-[#FCEDE3]/12 to-[#FFF8F2]/24 dark:from-[#0c0b0a]/52 dark:via-[#14110f]/18 dark:to-[#0c0b0a]/32"
          />

          {/* Top-left Now pill when live */}
          {isLiveNow && (
            <span className="pointer-events-none absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#eb610e]/35 bg-[#FFF8F2]/76 px-2.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[#c34a06] shadow-sm backdrop-blur-md dark:border-[#fb923c]/38 dark:bg-[#14110f]/68 dark:text-[#fdba74]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#eb610e] opacity-75 dark:bg-[#fb923c]" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#eb610e] dark:bg-[#fb923c]" />
              </span>
              Now
            </span>
          )}

          {/* Slim frosted-glass bottom info strip */}
          <div className="absolute inset-x-0 bottom-0 z-20 flex h-[50px] items-center justify-between gap-3 border-t border-[#14110e]/10 bg-[#FFF8F2]/68 px-4 backdrop-blur-md transition-colors duration-500 dark:border-[#f4ede2]/14 dark:bg-[#120f0d]/62 sm:h-[54px] sm:px-5">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <span
                style={{ color: accent }}
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#14110e]/[0.06] dark:bg-white/[0.08]"
              >
                {renderIcon(slot.icons[0], 'h-3.5 w-3.5')}
              </span>

              <h3 className="truncate font-sans text-[0.78rem] font-semibold uppercase tracking-[0.11em] text-[#14110e] dark:text-[#f8f3ec] sm:text-[0.82rem]">
                {slot.shortTitle}
              </h3>

              <span
                aria-hidden="true"
                className="h-3.5 w-px shrink-0 bg-[#14110e]/20 dark:bg-[#f4ede2]/22"
              />

              <span className="truncate font-mono text-[0.68rem] font-medium tracking-[0.03em] text-[#3d352d] dark:text-[#d8cdc0] sm:text-[0.72rem]">
                {slot.timeLabel}
              </span>
            </div>

            {isLiveNow && (
              <span className="hidden h-1.5 w-1.5 shrink-0 rounded-full bg-[#eb610e] shadow-[0_0_8px_rgba(235,97,14,0.8)] dark:bg-[#fb923c] sm:inline-block" />
            )}

            {/* Slim progress hairline */}
            {isLiveNow && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#14110e]/[0.06] dark:bg-[#f4ede2]/[0.08]"
              >
                <div
                  className="h-full transition-all duration-700 ease-out"
                  style={{
                    width: `${Math.max(liveProgress * 100, 6)}%`,
                    background: `linear-gradient(90deg, ${accent}, #fb923c)`,
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  )
}
