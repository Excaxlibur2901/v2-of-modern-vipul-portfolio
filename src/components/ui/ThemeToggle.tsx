import { AnimatePresence, motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

interface ThemeToggleProps {
  className?: string
}

/**
 * Minimal, tactile sliding pill toggle switching between Warm Ivory (Light)
 * and Charcoal Cinematic (Dark) themes with spring knob motion.
 */
export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { isDark, transitionPhase, toggleTheme } = useTheme()
  const isTransitioning = transitionPhase !== 'idle'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggleTheme}
      className={`group relative inline-flex h-[32px] w-[60px] shrink-0 cursor-pointer items-center rounded-full border p-[3px] transition-colors duration-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eb610e] ${
        isDark
          ? 'border-[#f4ede2]/18 bg-[#191512] shadow-[inset_0_1px_4px_rgba(0,0,0,0.6)] hover:border-[#ea6a19]/55'
          : 'border-[#14110e]/14 bg-[#f1e5d6] shadow-[inset_0_1px_3px_rgba(20,17,14,0.08)] hover:border-[#eb610e]/50'
      } ${className}`}
    >
      {/* Background resting icons */}
      <span
        aria-hidden="true"
        className="pointer-events-none flex w-full items-center justify-between px-[5px]"
      >
        <Sun
          className={`h-3.5 w-3.5 transition-opacity duration-300 ${
            isDark ? 'text-[#b8ae9f]/55 opacity-75' : 'opacity-0'
          }`}
          strokeWidth={2}
        />
        <Moon
          className={`h-3.5 w-3.5 transition-opacity duration-300 ${
            isDark ? 'opacity-0' : 'text-[#5c5349]/70 opacity-80'
          }`}
          strokeWidth={2}
        />
      </span>

      {/* Spring-animated sliding knob */}
      <motion.span
        aria-hidden="true"
        layout
        initial={false}
        animate={{
          x: isDark ? 28 : 0,
          scale: isTransitioning ? 1.08 : 1,
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className={`absolute left-[3px] flex h-[24px] w-[24px] items-center justify-center rounded-full shadow-sm transition-colors duration-500 ${
          isDark
            ? 'bg-[#ea6a19] text-[#0c0b0a] shadow-[0_2px_12px_rgba(234,106,25,0.55)]'
            : 'bg-[#fffdf9] text-[#eb610e] shadow-[0_2px_8px_rgba(20,17,14,0.16)]'
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="moon"
              initial={{ rotate: -45, scale: 0.65, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 45, scale: 0.65, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              <Moon className="h-3.5 w-3.5" strokeWidth={2.2} />
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={{ rotate: 45, scale: 0.65, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -45, scale: 0.65, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              <Sun className="h-3.5 w-3.5" strokeWidth={2.2} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.span>
    </button>
  )
}
