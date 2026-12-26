import { AnimatePresence, motion } from 'framer-motion'
import type { CompanionEdge, VerticalPlacement } from './miniVipulAssets'

interface SpeechBubbleProps {
  message: string | null
  edge: CompanionEdge
  verticalPlacement?: VerticalPlacement
  isDark: boolean
  compact?: boolean
  reducedMotion?: boolean
}

export function SpeechBubble({
  message,
  edge,
  verticalPlacement = 'top',
  isDark,
  compact = false,
  reducedMotion = false,
}: SpeechBubbleProps) {
  const isLeft = edge === 'left'
  const showBelow = verticalPlacement === 'bottom'

  return (
    <AnimatePresence>
      {message ? (
        <motion.div
          key={message}
          role="status"
          aria-live="polite"
          initial={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: showBelow ? -6 : 6, scale: 0.94 }
          }
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: showBelow ? -4 : 4, scale: 0.96 }
          }
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-none absolute z-20 ${
            showBelow ? 'top-full mt-2.5' : 'bottom-full mb-2.5'
          } ${isLeft ? 'left-0' : 'right-0'}`}
        >
          <div
            className={`relative whitespace-nowrap rounded-2xl border backdrop-blur-md transition-colors ${
              compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3.5 py-2 text-xs'
            } font-medium leading-snug shadow-lg ${
              isDark
                ? 'border-[#F36B21]/30 bg-[#171310]/95 text-[#f4ede2] shadow-black/45'
                : 'border-[#F2D8C7] bg-[#FFFCF9]/95 text-[#171717] shadow-[#d8986b]/18'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F36B21]"
                aria-hidden="true"
              />
              <span>{message}</span>
            </span>

            {/* Speech tail */}
            <span
              aria-hidden="true"
              className={`absolute h-2.5 w-2.5 rotate-45 ${
                showBelow
                  ? '-top-1.5 border-l border-t'
                  : '-bottom-1.5 border-b border-r'
              } ${isLeft ? 'left-5' : 'right-5'} ${
                isDark
                  ? 'border-[#F36B21]/30 bg-[#171310]'
                  : 'border-[#F2D8C7] bg-[#FFFCF9]'
              }`}
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
