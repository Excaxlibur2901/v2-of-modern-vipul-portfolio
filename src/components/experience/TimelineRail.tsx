import type { RefObject } from 'react'
import { motion } from 'framer-motion'
import type { TimelineMarker } from '../../data/experience'

interface TimelineRailProps {
  markers: TimelineMarker[]
  activeId: string
  onSelect: (marker: TimelineMarker) => void
  spineFillRef?: RefObject<HTMLSpanElement | null>
}

export function TimelineRail({
  markers,
  activeId,
  onSelect,
  spineFillRef,
}: TimelineRailProps) {
  return (
    <nav aria-label="Experience timeline years" className="relative select-none lg:sticky lg:top-28">
      {/* Mobile / Tablet compact 2x2 year selector (zero horizontal scrollbar) */}
      <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:hidden">
        {markers.map((marker) => {
          const isActive = marker.id === activeId
          return (
            <button
              key={marker.id}
              type="button"
              onClick={() => onSelect(marker)}
              className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-left transition-all duration-250 ${
                isActive
                  ? 'border-[#eb610e] bg-[#eb610e] text-white shadow-sm'
                  : 'border-[#14110e]/12 bg-[#fdfaf5]/85 text-[#2e2924] dark:border-[#f4ede2]/15 dark:bg-[#15120f]/80 dark:text-[#d8cebf]'
              }`}
            >
              <span className="text-xs font-bold">{marker.year}</span>
              <span
                className={`ml-1.5 text-[0.68rem] ${
                  isActive ? 'text-white/90' : 'text-[#6f6458] dark:text-[#a99d8f]'
                }`}
              >
                {marker.label}
              </span>
            </button>
          )
        })}
      </div>

      {/* Desktop vertical animated timeline rail */}
      <div className="relative hidden flex-col gap-16 py-2 lg:flex">
        {/* Continuous vertical spine */}
        <span
          aria-hidden="true"
          className="absolute bottom-6 left-[7px] top-4 w-[1.5px] bg-[#14110e]/16 dark:bg-[#f4ede2]/18"
        />

        {/* Scroll-driven illuminated saffron progress spine */}
        <span
          ref={spineFillRef}
          aria-hidden="true"
          style={{ transform: 'scaleY(0)' }}
          className="absolute bottom-6 left-[7px] top-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#eb610e] via-[#f47e2c] to-[#eb610e] shadow-[0_0_10px_rgba(235,97,14,0.45)] will-change-transform"
        />

        {markers.map((marker, idx) => {
          const isActive = marker.id === activeId
          return (
            <motion.button
              key={marker.id}
              type="button"
              onClick={() => onSelect(marker)}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.08 + idx * 0.05 }}
              className="group relative flex cursor-pointer items-start gap-4 text-left"
            >
              {/* Animated node dot */}
              <span className="relative z-10 mt-1 flex h-4 w-4 shrink-0 items-center justify-center">
                {isActive && (
                  <motion.span
                    layoutId="timeline-node-ring"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute -inset-1 rounded-full bg-[#eb610e]/22"
                  />
                )}
                <span
                  className={`h-3.5 w-3.5 rounded-full border-[1.75px] transition-all duration-300 ${
                    isActive
                      ? 'border-[#eb610e] bg-[#eb610e] shadow-[0_0_10px_rgba(235,97,14,0.65)]'
                      : 'border-[#14110e]/45 bg-[#fbf7f2] group-hover:border-[#eb610e] dark:border-[#f4ede2]/45 dark:bg-[#0c0b0a]'
                  }`}
                />
              </span>

              <span className="flex flex-col">
                <span
                  className={`font-sans text-[0.95rem] font-bold leading-tight transition-colors duration-250 ${
                    isActive
                      ? 'text-[#eb610e]'
                      : 'text-[#14110e] group-hover:text-[#eb610e] dark:text-[#f4ede2]'
                  }`}
                >
                  {marker.year}
                </span>
                <span className="mt-0.5 text-[0.75rem] font-medium text-[#5c5349] dark:text-[#a99d8f]">
                  {marker.label}
                </span>
              </span>
            </motion.button>
          )
        })}
      </div>
    </nav>
  )
}
