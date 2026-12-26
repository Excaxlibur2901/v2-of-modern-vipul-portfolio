import { motion } from 'framer-motion'
import { Moon, Sun, Sunrise, Sunset } from 'lucide-react'
import type { ZonedTimeInfo } from '../../data/dayFlow'
import { useTheme } from '../../context/ThemeContext'
import { Counter } from './reactbits/Counter'

interface DayFlowClockProps {
  timeInfo: ZonedTimeInfo
}

function getPhaseIcon(phase: ZonedTimeInfo['dayPhase']) {
  switch (phase) {
    case 'Morning':
      return Sunrise
    case 'Afternoon':
      return Sun
    case 'Evening':
      return Sunset
    case 'Night':
      return Moon
  }
}

export function DayFlowClock({ timeInfo }: DayFlowClockProps) {
  const { isDark } = useTheme()
  const PhaseIcon = getPhaseIcon(timeInfo.dayPhase)

  const radius = 108
  const strokeWidth = 2.6
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - timeInfo.dayProgress)

  const angleRad = (timeInfo.dayProgress * 360 - 90) * (Math.PI / 180)
  const tipX = 120 + radius * Math.cos(angleRad)
  const tipY = 120 + radius * Math.sin(angleRad)

  const artSrc = isDark
    ? '/images/about/sahyadri-mountains-bottom.jpg'
    : '/images/about/sahyadri-ivory.png'

  return (
    <div className="relative flex items-center justify-center">
      {/* Restrained ambient lighting behind the circular dial */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[210px] w-[210px] rounded-full bg-[#eb610e]/[0.12] blur-[52px] dark:bg-[#f97316]/[0.2]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 -left-2 h-[140px] w-[140px] rounded-full bg-[#a855f7]/[0.06] blur-[46px] dark:bg-[#a855f7]/[0.14]"
      />

      {/* Circular Glass Dial */}
      <div className="relative flex h-[218px] w-[218px] items-center justify-center overflow-hidden rounded-full border border-[#14110e]/12 bg-[#FFF8F2]/80 shadow-[0_22px_54px_-22px_rgba(20,17,14,0.22),inset_0_1px_0_rgba(255,255,255,0.88)] backdrop-blur-xl transition-colors duration-700 dark:border-[#f4ede2]/16 dark:bg-[#14110f]/82 dark:shadow-[0_26px_64px_-20px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(244,237,226,0.1)] lg:h-[234px] lg:w-[234px]">
        {/* Sahyadri Horizon Artwork inside the lower half of the clock */}
        <img
          src={artSrc}
          alt=""
          aria-hidden="true"
          draggable={false}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom transition-opacity duration-700 ${
            isDark ? 'opacity-48' : 'opacity-42'
          }`}
        />

        {/* Soft radial glass veil keeping digits crisp without hiding artwork */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,248,242,0.72)_0%,rgba(252,237,227,0.44)_58%,rgba(235,97,14,0.12)_100%)] dark:bg-[radial-gradient(circle_at_50%_38%,rgba(20,17,15,0.68)_0%,rgba(14,12,11,0.52)_58%,rgba(249,115,22,0.14)_100%)]"
        />

        {/* Fine Animated Circular Progress Ring */}
        <svg
          viewBox="0 0 240 240"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="df-clock-ring-grad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="55%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#eb610e" />
            </linearGradient>
            <filter
              id="df-clock-glow"
              x="-25%"
              y="-25%"
              width="150%"
              height="150%"
            >
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle cardinal ticks */}
          {[0, 90, 180, 270].map((deg) => {
            const rad = ((deg - 90) * Math.PI) / 180
            return (
              <line
                key={deg}
                x1={120 + 98 * Math.cos(rad)}
                y1={120 + 98 * Math.sin(rad)}
                x2={120 + 103.5 * Math.cos(rad)}
                y2={120 + 103.5 * Math.sin(rad)}
                className="stroke-[#14110e]/28 dark:stroke-[#f4ede2]/34"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            )
          })}

          {/* Track circle */}
          <circle
            cx="120"
            cy="120"
            r={radius}
            fill="none"
            className="stroke-[#14110e]/10 dark:stroke-[#f4ede2]/10"
            strokeWidth={strokeWidth}
          />

          {/* Live Saffron Progress Arc */}
          <circle
            cx="120"
            cy="120"
            r={radius}
            fill="none"
            stroke="url(#df-clock-ring-grad)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 120 120)"
            filter="url(#df-clock-glow)"
            className="transition-[stroke-dashoffset] duration-700 ease-out"
          />

          {/* Glowing tip bead */}
          <circle
            cx={tipX}
            cy={tipY}
            r="3.4"
            fill="#fb923c"
            filter="url(#df-clock-glow)"
            className="transition-[cx,cy] duration-700 ease-out"
          />
        </svg>

        {/* Crisp Centered Time Readout */}
        <div className="relative z-20 flex flex-col items-center justify-center px-4 text-center">
          {/* Small Day / Night Indicator */}
          <span className="mb-2 inline-flex items-center gap-1 rounded-full border border-[#eb610e]/25 bg-[#FFF8F2]/68 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-[#c34a06] backdrop-blur-sm dark:border-[#fb923c]/28 dark:bg-[#14110f]/62 dark:text-[#fdba74]">
            <PhaseIcon className="h-2.5 w-2.5" />
            {timeInfo.dayPhase}
          </span>

          {/* Current Date & Day */}
          <p className="text-[0.74rem] font-medium tracking-[0.02em] text-[#3d352d] dark:text-[#dfd5c8]">
            {timeInfo.dateLabel}
          </p>

          {/* Large Digital Live Time */}
          <div
            aria-label={`${String(timeInfo.hours12).padStart(2, '0')}:${String(timeInfo.minutes).padStart(2, '0')} ${timeInfo.period} IST`}
            className="mt-1 flex items-baseline justify-center font-sans text-[#14110e] dark:text-[#f8f3ec]"
          >
            <div className="flex items-center text-[2.65rem] font-semibold tracking-[-0.045em] lg:text-[2.9rem]">
              <Counter
                value={timeInfo.hours12}
                places={[10, 1]}
                height={48}
                ariaLabel={`Hour ${timeInfo.hours12}`}
              />
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="mx-0.5 -translate-y-0.5 font-light text-[#eb610e] dark:text-[#fb923c]"
              >
                :
              </motion.span>
              <Counter
                value={timeInfo.minutes}
                places={[10, 1]}
                height={48}
                ariaLabel={`Minute ${timeInfo.minutes}`}
              />
            </div>

            <span className="ml-1 text-[0.7rem] font-semibold tracking-[0.1em] text-[#5c5349] dark:text-[#c7bbb0]">
              {timeInfo.period}
            </span>
          </div>

          <span className="mt-1.5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[#5c5349]/85 dark:text-[#b8ae9f]/85">
            Asia/Kolkata
          </span>
        </div>
      </div>
    </div>
  )
}
