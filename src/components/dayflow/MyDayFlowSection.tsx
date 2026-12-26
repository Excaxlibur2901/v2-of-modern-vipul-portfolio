import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import {
  DAY_SCHEDULE,
  getZonedTimeInfo,
  type EveningToolId,
  type ZonedTimeInfo,
} from '../../data/dayFlow'
import { AnimatedContent } from './reactbits/AnimatedContent'
import { CardSwap } from './reactbits/CardSwap'
import { DayFlowClock } from './DayFlowClock'
import { ActivityCard } from './ActivityCard'
import { CollegeActivityCard } from './CollegeActivityCard'
import { AppDock } from './AppDock'
import { MagneticButton } from './MagneticButton'

export function MyDayFlowSection() {
  const [timeInfo, setTimeInfo] = useState<ZonedTimeInfo>(() =>
    getZonedTimeInfo(new Date()),
  )
  const [previewIndex, setPreviewIndex] = useState<number | null>(null)
  const [selectedToolId, setSelectedToolId] = useState<EveningToolId | null>(null)
  const lastSlotIdRef = useRef<string>(timeInfo.activeSlot.id)

  useEffect(() => {
    const tick = () => {
      const next = getZonedTimeInfo(new Date())
      setTimeInfo(next)

      // Automatically transition to the new active slide when Asia/Kolkata time enters a new slot
      if (next.activeSlot.id !== lastSlotIdRef.current) {
        lastSlotIdRef.current = next.activeSlot.id
        setPreviewIndex(null)
      }
    }

    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  const liveIndex = timeInfo.activeSlotIndex
  const displayIndex =
    previewIndex !== null && previewIndex < DAY_SCHEDULE.length
      ? previewIndex
      : liveIndex

  const isPreviewingOther = previewIndex !== null && displayIndex !== liveIndex
  const liveSlot = DAY_SCHEDULE[liveIndex]
  const displaySlot = DAY_SCHEDULE[displayIndex]
  const showEveningDock = displaySlot.id === 'build-explore'

  const handleStep = (delta: number) => {
    const next = (displayIndex + delta + DAY_SCHEDULE.length) % DAY_SCHEDULE.length
    setPreviewIndex(next === liveIndex ? null : next)
  }

  const handleSelectIndex = (idx: number) => {
    setPreviewIndex(idx === liveIndex ? null : idx)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      handleStep(-1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      handleStep(1)
    } else if (e.key === 'Escape' && isPreviewingOther) {
      setPreviewIndex(null)
    }
  }

  return (
    <section
      id="my-day-right-now"
      aria-labelledby="my-day-right-now-heading"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className="relative z-20 overflow-hidden border-t border-[#171717]/10 bg-[#FCEDE3]/78 backdrop-blur-md transition-colors duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none dark:border-[#f4ede2]/10 dark:bg-[#0b0908]/72"
    >
      {/* Subtle warm horizon wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#eb610e]/[0.06] to-transparent dark:from-[#f97316]/[0.08]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 hidden h-64 w-64 -translate-y-1/2 rounded-full bg-[#a855f7]/[0.08] blur-[90px] dark:block"
      />

      <div className="mx-auto max-w-[1320px] px-5 py-7 sm:px-8 sm:py-8 lg:px-12 lg:py-9">
        {/* Compact Header Bar */}
        <AnimatedContent
          distance={14}
          duration={0.55}
          className="mb-4 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5">
            <span className="font-bold text-[#eb610e]">/</span>
            <h2
              id="my-day-right-now-heading"
              className="text-[0.74rem] font-semibold uppercase tracking-[0.2em] text-[#2e2924] dark:text-[#e6ddd1]"
            >
              MY DAY — RIGHT NOW
            </h2>
            <span className="hidden h-px w-12 bg-[#14110e]/22 dark:bg-[#f4ede2]/22 sm:inline-block" />
          </div>

          <div className="flex items-center gap-2">
            {isPreviewingOther && (
              <button
                type="button"
                onClick={() => setPreviewIndex(null)}
                className="inline-flex items-center gap-1 rounded-full border border-[#eb610e]/30 bg-[#eb610e]/10 px-2.5 py-0.5 text-[0.65rem] font-medium text-[#c34a06] transition-colors hover:bg-[#eb610e]/18 dark:border-[#fb923c]/32 dark:bg-[#f97316]/14 dark:text-[#fdba74]"
              >
                <RotateCcw className="h-2.5 w-2.5" />
                <span>Now</span>
              </button>
            )}

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14110e]/10 bg-[#FFFDF9]/72 px-2.5 py-0.5 text-[0.68rem] font-medium text-[#2e2924] backdrop-blur-md dark:border-[#f4ede2]/12 dark:bg-[#171311]/78 dark:text-[#dfd5c8]">
              <span className="relative flex h-1.5 w-1.5">
                {timeInfo.isWithinExactSlot && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                )}
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span>
                {timeInfo.isWithinExactSlot ? 'Now' : 'Next'} · {liveSlot.shortTitle}
              </span>
            </span>

            <div className="flex items-center gap-1">
              <MagneticButton
                onClick={() => handleStep(-1)}
                ariaLabel="Previous activity"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[#14110e]/12 bg-[#FFFDF9]/78 text-[#2e2924] transition-colors hover:border-[#eb610e]/45 hover:text-[#eb610e] dark:border-[#f4ede2]/14 dark:bg-[#181412]/80 dark:text-[#dfd5c8] dark:hover:border-[#fb923c]/45 dark:hover:text-[#fb923c]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </MagneticButton>
              <MagneticButton
                onClick={() => handleStep(1)}
                ariaLabel="Next activity"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[#14110e]/12 bg-[#FFFDF9]/78 text-[#2e2924] transition-colors hover:border-[#eb610e]/45 hover:text-[#eb610e] dark:border-[#f4ede2]/14 dark:bg-[#181412]/80 dark:text-[#dfd5c8] dark:hover:border-[#fb923c]/45 dark:hover:text-[#fb923c]"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </div>
        </AnimatedContent>

        {/* Main Horizontal Stage: ~25% Clock / ~75% Full-Bleed Depth Carousel */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-8">
          {/* LEFT: Circular Sahyadri Glass Clock */}
          <AnimatedContent
            distance={18}
            duration={0.65}
            delay={0.05}
            className="flex justify-center"
          >
            <DayFlowClock timeInfo={timeInfo} />
          </AnimatedContent>

          {/* RIGHT: Full-Bleed Depth Carousel + Slim Timeline */}
          <div className="flex min-w-0 flex-col gap-3">
            <AnimatedContent distance={22} duration={0.68} delay={0.12}>
              <CardSwap
                items={DAY_SCHEDULE}
                activeIndex={displayIndex}
                onChangeIndex={handleSelectIndex}
                getKey={(slot) => slot.id}
                renderCard={(slot, idx, _offset, isFocused) =>
                  slot.id === 'college' ? (
                    <CollegeActivityCard
                      slot={slot}
                      isFocused={isFocused}
                      isLiveNow={idx === liveIndex}
                      liveProgress={timeInfo.activeSlotProgress}
                    />
                  ) : (
                    <ActivityCard
                      slot={slot}
                      isFocused={isFocused}
                      isLiveNow={idx === liveIndex}
                      liveProgress={timeInfo.activeSlotProgress}
                    />
                  )
                }
              />
            </AnimatedContent>

            {/* Slim Horizontal Activity Timeline with Animated Active Indicator */}
            <nav
              aria-label="Daily schedule timeline"
              className="flex items-center justify-start gap-1.5 overflow-x-auto pb-1 pt-0.5 sm:justify-center sm:gap-2"
            >
              {DAY_SCHEDULE.map((slot, idx) => {
                const isLive = idx === liveIndex
                const isFocused = idx === displayIndex
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => handleSelectIndex(idx)}
                    className={`group relative flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.66rem] transition-colors duration-300 ${
                      isFocused
                        ? isLive
                          ? 'font-semibold text-[#c34a06] dark:text-[#fdba74]'
                          : 'font-medium text-[#14110e] dark:text-[#f8f3ec]'
                        : isLive
                          ? 'font-medium text-[#c34a06] dark:text-[#fdba74]'
                          : 'text-[#6d6257] hover:text-[#14110e] dark:text-[#a99d8f] dark:hover:text-[#f8f3ec]'
                    }`}
                  >
                    {isFocused && (
                      <motion.span
                        layoutId="dayflow-active-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                        className={`pointer-events-none absolute inset-0 rounded-full border ${
                          isLive
                            ? 'border-[#eb610e]/38 bg-[#eb610e]/10 dark:border-[#fb923c]/38 dark:bg-[#f97316]/14'
                            : 'border-[#14110e]/18 bg-[#FFFDF9]/82 dark:border-[#f4ede2]/22 dark:bg-[#1a1614]/82'
                        }`}
                      />
                    )}

                    <span
                      className={`relative z-10 h-1.5 w-1.5 rounded-full transition-colors ${
                        isLive
                          ? 'bg-[#eb610e] shadow-[0_0_6px_rgba(235,97,14,0.75)] dark:bg-[#fb923c]'
                          : isFocused
                            ? 'bg-[#14110e]/60 dark:bg-[#f4ede2]/65'
                            : 'bg-[#14110e]/20 group-hover:bg-[#14110e]/45 dark:bg-[#f4ede2]/22 dark:group-hover:bg-[#f4ede2]/50'
                      }`}
                    />
                    <span className="relative z-10 font-mono text-[0.62rem] opacity-85">
                      {slot.timelineTime}
                    </span>
                    <span aria-hidden="true" className="relative z-10 opacity-40">
                      —
                    </span>
                    <span className="relative z-10 whitespace-nowrap">
                      {slot.shortTitle}
                    </span>
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Compact Evening Floating Dock (only when 8 PM onwards slide is focused) */}
        <AnimatePresence>
          {showEveningDock && (
            <div className="mt-2">
              <AppDock
                key="evening-dock"
                selectedToolId={selectedToolId}
                onSelectTool={setSelectedToolId}
              />
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
