import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { GraduationCap, Play, X } from 'lucide-react'
import type { ActivitySlot } from '../../data/dayFlow'
import { useTheme } from '../../context/ThemeContext'
import { SpotlightCard } from './reactbits/SpotlightCard'

interface CollegeActivityCardProps {
  slot: ActivitySlot
  isFocused: boolean
  isLiveNow: boolean
  liveProgress: number
}

export function CollegeActivityCard({
  slot,
  isFocused,
  isLiveNow,
  liveProgress,
}: CollegeActivityCardProps) {
  const { isDark } = useTheme()
  const prefersReducedMotion = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement | null>(null)

  const [isHovered, setIsHovered] = useState(false)
  const [isTapPreviewing, setIsTapPreviewing] = useState(false)
  const [videoReady, setVideoReady] = useState(false)
  const [videoError, setVideoError] = useState(false)

  const thumbnailSrc =
    slot.thumbnailSrc ?? '/images/day-flow/college-thumbnail.webp'
  const videoSrc = slot.videoSrc ?? '/videos/day-flow/college-preview.mp4'

  const isPreviewActive =
    isFocused && (isHovered || isTapPreviewing) && !videoError

  // Stop any active preview when the slide leaves center focus
  useEffect(() => {
    if (!isFocused) {
      setIsHovered(false)
      setIsTapPreviewing(false)
    }
  }, [isFocused])

  // Autoplay muted full-card video strictly on active hover / tap preview
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (isPreviewActive) {
      video.muted = true
      const playPromise = video.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Ignore browser autoplay interruptions gracefully
        })
      }
    } else {
      video.pause()
      try {
        video.currentTime = 0
      } catch {
        // Ignore seek errors before metadata is loaded
      }
    }
  }, [isPreviewActive])

  const handleMouseEnter = () => {
    if (!isFocused) return
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
  }

  const handleCardClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!isFocused) return
    if (window.matchMedia('(hover: none)').matches) {
      e.stopPropagation()
      if (!videoError) {
        setIsTapPreviewing((prev) => !prev)
      }
    }
  }

  const handleCloseTapPreview = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    setIsTapPreviewing(false)
    setIsHovered(false)
  }

  const borderClass = isFocused
    ? isLiveNow
      ? 'border-[#eb610e]/55 shadow-[0_20px_48px_-18px_rgba(235,97,14,0.34),0_0_0_1px_rgba(249,115,22,0.22)] dark:border-[#fb923c]/55 dark:shadow-[0_24px_56px_-18px_rgba(249,115,22,0.36),0_0_0_1px_rgba(251,146,60,0.24)]'
      : 'border-[#14110e]/18 shadow-[0_18px_42px_-20px_rgba(20,17,14,0.24)] dark:border-[#f4ede2]/22 dark:shadow-[0_22px_50px_-20px_rgba(0,0,0,0.72)]'
    : 'border-[#14110e]/12 shadow-[0_10px_26px_-18px_rgba(20,17,14,0.16)] dark:border-[#f4ede2]/12'

  return (
    <motion.div
      animate={{
        scale: isPreviewActive && !prefersReducedMotion ? 1.024 : 1,
        y: isPreviewActive && !prefersReducedMotion ? -2 : 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 280,
        damping: 26,
        mass: 0.72,
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      className="relative w-full"
    >
      <SpotlightCard
        active={isFocused}
        spotlightColor={
          isDark ? 'rgba(251, 146, 60, 0.14)' : 'rgba(243, 107, 33, 0.1)'
        }
        borderSpotlightColor={
          isDark ? 'rgba(251, 146, 60, 0.55)' : 'rgba(235, 97, 14, 0.45)'
        }
        className={`h-[218px] w-full rounded-[22px] border transition-all duration-500 sm:h-[234px] ${borderClass}`}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[21px]">
          {/* 1. DEFAULT: Existing Original College Photograph (unchanged composition) */}
          <div className="absolute inset-0">
            <img
              src={thumbnailSrc}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full scale-115 object-cover blur-2xl brightness-[1.06] saturate-[0.9] dark:brightness-[0.42] dark:saturate-[0.85]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FFF8F2]/80 via-[#FCEDE3]/52 to-[#FFF8F2]/28 dark:from-[#0f0d0b]/82 dark:via-[#14110f]/58 dark:to-[#0f0d0b]/30"
            />

            <div className="relative z-10 flex h-full w-full items-stretch justify-between pb-[50px] sm:pb-[54px]">
              <div className="flex min-w-0 flex-1 flex-col justify-end p-4 sm:p-5">
                <p className="font-serif text-[1.45rem] font-semibold leading-tight tracking-[-0.02em] text-[#14110e] dark:text-[#f8f3ec] sm:text-[1.68rem]">
                  College
                </p>
                <p className="mt-1 hidden text-[0.76rem] font-medium text-[#4a4138] dark:text-[#cbc0b3] sm:block">
                  RCPCOEP, Shirpur
                </p>
              </div>

              <div className="relative flex h-full shrink-0 items-center justify-center px-3 pt-2 sm:px-5 sm:pt-2.5">
                <div className="relative h-full aspect-[3/4] overflow-hidden rounded-t-[14px] border-x border-t border-[#14110e]/10 bg-[#14110e]/[0.06] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.28)] dark:border-[#f4ede2]/14 dark:bg-black/25">
                  <motion.img
                    src={thumbnailSrc}
                    alt="Vipul at RCP COEP college"
                    draggable={false}
                    animate={{
                      scale: isPreviewActive && !prefersReducedMotion ? 1.05 : 1,
                    }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-contain object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 2. HOVER: Full-Card College Video (100% width × 100% height, inset-0, object-cover) */}
          {!videoError && (
            <motion.video
              ref={videoRef}
              src={videoSrc}
              poster={thumbnailSrc}
              muted
              loop
              playsInline
              preload="metadata"
              onLoadedData={() => setVideoReady(true)}
              onError={() => setVideoError(true)}
              initial={false}
              animate={{
                clipPath: isPreviewActive
                  ? 'inset(0% 0% 0% 0%)'
                  : 'inset(0% 100% 0% 0%)',
                opacity: isPreviewActive && videoReady ? 1 : 0,
              }}
              transition={{
                clipPath: {
                  duration: prefersReducedMotion ? 0.16 : 0.62,
                  ease: [0.22, 1, 0.36, 1],
                },
                opacity: {
                  duration: prefersReducedMotion ? 0.16 : 0.42,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}
              className="pointer-events-none absolute inset-0 z-10 h-full w-full object-cover object-center"
            />
          )}

          {/* 3. Top-Left Status Pills (above both image & video) */}
          <div className="pointer-events-none absolute left-3 top-3 z-20 flex items-center gap-2">
            {isLiveNow && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#eb610e]/35 bg-[#FFF8F2]/78 px-2.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[#c34a06] shadow-sm backdrop-blur-md dark:border-[#fb923c]/38 dark:bg-[#14110f]/70 dark:text-[#fdba74]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#eb610e] opacity-75 dark:bg-[#fb923c]" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#eb610e] dark:bg-[#fb923c]" />
                </span>
                Now
              </span>
            )}

            <AnimatePresence>
              {isPreviewActive && (
                <motion.span
                  initial={{ opacity: 0, x: -6, scale: 0.94 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -4, scale: 0.94 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#14110e]/56 px-2.5 py-0.5 text-[0.6rem] font-medium tracking-[0.05em] text-[#FFF8F2] backdrop-blur-md"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#fb923c]" />
                  At College
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Tap Close Control */}
          <AnimatePresence>
            {isTapPreviewing && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.18 }}
                onClick={handleCloseTapPreview}
                aria-label="Return to college photo"
                className="absolute right-3 top-3 z-30 flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-black/58 text-white backdrop-blur-md transition-colors hover:bg-black/80"
              >
                <X className="h-3.5 w-3.5" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* 4. Bottom Gradient Overlay (above both image and video) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#FCEDE3]/78 via-[#FFF8F2]/26 to-transparent dark:from-[#0e0c0b]/82 dark:via-[#14110f]/30 dark:to-transparent"
          />

          {/* 5. Full-Width Glass Information Strip (above both image and video) */}
          <div className="absolute inset-x-0 bottom-0 z-30 flex h-[50px] items-center justify-between gap-3 border-t border-[#14110e]/12 bg-[#FFF8F2]/66 px-4 shadow-[0_-4px_18px_-12px_rgba(20,17,14,0.18)] backdrop-blur-md transition-colors duration-500 dark:border-[#f4ede2]/15 dark:bg-[#120f0d]/60 sm:h-[54px] sm:px-5">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#eb610e]/14 text-[#eb610e] dark:bg-[#f97316]/20 dark:text-[#fb923c]">
                <GraduationCap className="h-3.5 w-3.5" strokeWidth={2} />
              </span>

              <h3 className="truncate font-sans text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-[#14110e] dark:text-[#f8f3ec] sm:text-[0.82rem]">
                COLLEGE
              </h3>

              <span
                aria-hidden="true"
                className="h-3.5 w-px shrink-0 bg-[#14110e]/20 dark:bg-[#f4ede2]/22"
              />

              <span className="truncate font-mono text-[0.68rem] font-medium tracking-[0.03em] text-[#3d352d] dark:text-[#d8cdc0] sm:text-[0.72rem]">
                {slot.timeLabel}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {isLiveNow ? (
                <span className="hidden h-1.5 w-1.5 rounded-full bg-[#eb610e] shadow-[0_0_8px_rgba(235,97,14,0.8)] dark:bg-[#fb923c] sm:inline-block" />
              ) : (
                !videoError &&
                !isPreviewActive && (
                  <Play className="h-3 w-3 text-[#5c5349]/80 dark:text-[#cfc4b5]/80" />
                )
              )}
            </div>

            {isLiveNow && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#14110e]/[0.06] dark:bg-[#f4ede2]/[0.08]"
              >
                <div
                  className="h-full transition-all duration-700 ease-out"
                  style={{
                    width: `${Math.max(liveProgress * 100, 6)}%`,
                    background: 'linear-gradient(90deg, #eb610e, #fb923c)',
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
