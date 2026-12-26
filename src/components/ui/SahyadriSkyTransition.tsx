import { AnimatePresence, motion } from 'framer-motion'
import { useTheme } from '../../context/ThemeContext'

/**
 * Transient, GPU-only atmospheric sky & horizon veil inspired by Sahyadri
 * sunsets (Dusk: Light -> Dark) and sunrises (Dawn: Dark -> Light).
 * Never persists as a theme; gently fades out once the target mode settles.
 */
export function SahyadriSkyTransition() {
  const { transitionPhase } = useTheme()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[35] overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {transitionPhase === 'dusk' && (
          <motion.div
            key="sahyadri-dusk"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.85, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.45, times: [0, 0.28, 0.65, 1], ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            {/* Descending warm sunset sky wash */}
            <motion.div
              initial={{ y: '-8%', opacity: 0.4 }}
              animate={{ y: '4%', opacity: 1 }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(24,18,16,0.22)_0%,rgba(195,74,6,0.16)_42%,rgba(235,97,14,0.24)_78%,rgba(12,11,10,0.34)_100%)]"
            />
            {/* Low Sahyadri ridge sunset bloom sinking gently */}
            <motion.div
              initial={{ y: -18, scale: 0.94, opacity: 0.5 }}
              animate={{ y: 26, scale: 1.06, opacity: 1 }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 bottom-[-10%] h-[52vh] bg-[radial-gradient(62%_75%_at_34%_78%,rgba(235,97,14,0.34)_0%,rgba(184,68,9,0.18)_46%,transparent_78%)] blur-2xl"
            />
          </motion.div>
        )}

        {transitionPhase === 'dawn' && (
          <motion.div
            key="sahyadri-dawn"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.82, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.45, times: [0, 0.28, 0.65, 1], ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            {/* Rising golden morning sky illumination */}
            <motion.div
              initial={{ y: '6%', opacity: 0.5 }}
              animate={{ y: '-4%', opacity: 1 }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 bg-[linear-gradient(0deg,rgba(246,142,54,0.26)_0%,rgba(255,214,158,0.2)_38%,rgba(251,247,242,0.14)_78%,transparent_100%)]"
            />
            {/* Sahyadri sunrise horizon glow ascending softly */}
            <motion.div
              initial={{ y: 30, scale: 0.92, opacity: 0.45 }}
              animate={{ y: -20, scale: 1.08, opacity: 1 }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 bottom-[-8%] h-[54vh] bg-[radial-gradient(65%_75%_at_42%_76%,rgba(244,132,42,0.3)_0%,rgba(255,219,165,0.22)_46%,transparent_78%)] blur-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
