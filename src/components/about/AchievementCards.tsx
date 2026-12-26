import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { ArrowUpRight, CalendarDays, Layers, Trophy, Users, X } from 'lucide-react'
import { ACHIEVEMENTS, type AchievementItem } from '../../data/about'
import { useScrollController } from '../../context/ScrollContext'

function renderAchievementIcon(icon: AchievementItem['icon']) {
  const cls =
    'h-6 w-6 shrink-0 text-[#eb610e] transition-transform duration-300 group-hover:scale-110 sm:h-7 sm:w-7'
  switch (icon) {
    case 'calendar':
      return <CalendarDays className={cls} strokeWidth={1.75} />
    case 'layers':
      return <Layers className={cls} strokeWidth={1.75} />
    case 'users':
      return <Users className={cls} strokeWidth={1.75} />
    case 'trophy':
      return <Trophy className={cls} strokeWidth={1.75} />
  }
}

interface CounterValueProps {
  item: AchievementItem
}

function CounterValue({ item }: CounterValueProps) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const [display, setDisplay] = useState(
    item.numericTarget !== undefined ? `0${item.suffix ?? ''}` : item.value,
  )

  useEffect(() => {
    if (!inView || item.numericTarget === undefined) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setDisplay(item.value)
      return
    }

    const target = item.numericTarget
    const duration = 560
    const startTime = performance.now()
    let frameId = 0

    const step = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(eased * target)
      setDisplay(`${current}${item.suffix ?? ''}`)
      if (progress < 1) {
        frameId = window.requestAnimationFrame(step)
      } else {
        setDisplay(item.value)
      }
    }

    frameId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(frameId)
  }, [inView, item.numericTarget, item.suffix, item.value])

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  )
}

interface CardItemProps {
  item: AchievementItem
  index: number
  isSelected: boolean
  onSelect: () => void
}

function AchievementCard({ item, index, isSelected, onSelect }: CardItemProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null)
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false })

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    })
  }

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      aria-expanded={isSelected}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.08 + index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2 }}
      className={`group relative flex h-full w-full min-w-0 cursor-pointer items-center gap-3 overflow-hidden rounded-[12px] border px-3.5 py-3.5 text-left backdrop-blur-sm transition-all duration-300 sm:px-4 sm:py-4 xl:gap-3.5 xl:px-4 ${
        isSelected
          ? 'border-[#F36B21]/70 bg-[#FFFCF9] shadow-[0_14px_30px_-14px_rgba(243,107,33,0.28)] dark:border-[#ea6a19]/75 dark:bg-[#1b1511]/92 dark:shadow-[0_14px_36px_-18px_rgba(234,106,25,0.5)]'
          : 'border-[#F2D8C7] bg-[#FFFCF9]/92 shadow-[0_10px_28px_-18px_rgba(148,78,28,0.2)] hover:border-[#F36B21]/60 hover:bg-[#FFFCF9] hover:shadow-[0_14px_30px_-16px_rgba(243,107,33,0.24)] dark:border-[#c9b498]/28 dark:bg-[#120f0d]/78 dark:shadow-none dark:hover:border-[#ea6a19]/65 dark:hover:bg-[#191410]/88'
      }`}
    >
      {/* Subtle cursor-tracking warm saffron spotlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active || isSelected ? 1 : 0,
          background: `radial-gradient(190px circle at ${spot.x}% ${spot.y}%, rgba(235, 97, 14, 0.13), transparent 68%)`,
        }}
      />

      {/* Crisp top specular highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent dark:via-[#f4ede2]/25"
      />

      <span className="relative z-[1] flex shrink-0 items-center justify-center">
        {renderAchievementIcon(item.icon)}
      </span>

      <span className="relative z-[1] flex min-w-0 flex-col">
        <span className="whitespace-nowrap font-sans text-[1.2rem] font-bold leading-[1.15] tracking-[-0.02em] text-[#171717] transition-colors duration-400 dark:font-semibold dark:text-[#f4ede2] sm:text-[1.28rem] xl:text-[1.35rem]">
          <CounterValue item={item} />
        </span>
        <span className="mt-1 whitespace-normal text-[0.76rem] font-medium leading-[1.28] text-[#625B55] transition-colors duration-400 dark:font-normal dark:text-[#cfc4b5]/90 sm:text-[0.79rem] xl:whitespace-nowrap xl:text-[0.8rem]">
          {item.label}
        </span>
      </span>
    </motion.button>
  )
}

export function AchievementCards() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const { scrollToSection } = useScrollController()
  const selectedItem = ACHIEVEMENTS.find((a) => a.id === selectedId) ?? null

  return (
    <div className="w-full min-w-0">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[1.04fr_0.82fr_1.18fr_1.48fr] xl:gap-3.5">
        {ACHIEVEMENTS.map((item, idx) => (
          <AchievementCard
            key={item.id}
            item={item}
            index={idx}
            isSelected={selectedId === item.id}
            onSelect={() => setSelectedId((curr) => (curr === item.id ? null : item.id))}
          />
        ))}
      </div>

      {/* Expandable factual detail panel on click/tap */}
      <AnimatePresence initial={false} mode="wait">
        {selectedItem && (
          <motion.div
            key={selectedItem.id}
            initial={{ opacity: 0, height: 0, y: -6 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -6 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3.5 flex flex-col justify-between gap-4 rounded-[12px] border border-[#eb610e]/35 bg-[#fffcf7]/95 px-5 py-4 shadow-[0_12px_30px_-18px_rgba(148,78,28,0.28)] backdrop-blur-sm transition-colors duration-400 dark:bg-[#15110e]/92 dark:shadow-none sm:flex-row sm:items-center">
              <div className="min-w-0 pr-2">
                <p className="font-serif text-[1.05rem] font-semibold italic text-[#14110e] dark:text-[#f4ede2]">
                  {selectedItem.detailTitle}
                </p>
                <p className="mt-1 text-[0.86rem] leading-relaxed text-[#433a31] dark:text-[#cfc4b5]/90">
                  {selectedItem.detailText}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                {selectedItem.ctaTarget && selectedItem.ctaLabel && (
                  <a
                    href={`#${selectedItem.ctaTarget}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(selectedItem.ctaTarget!)
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#eb610e]/50 bg-[#eb610e]/10 px-4 py-1.5 text-[0.78rem] font-semibold text-[#c34a06] transition-all duration-200 hover:bg-[#eb610e] hover:text-white dark:border-[#ea6a19]/55 dark:bg-[#ea6a19]/12 dark:text-[#f4ede2] dark:hover:bg-[#ea6a19] dark:hover:text-[#0c0b0a]"
                  >
                    <span>{selectedItem.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close detail note"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#14110e]/16 text-[#5c5349] transition-colors hover:border-[#eb610e]/55 hover:text-[#14110e] dark:border-[#f4ede2]/15 dark:text-[#b8ae9f] dark:hover:text-[#f4ede2]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
