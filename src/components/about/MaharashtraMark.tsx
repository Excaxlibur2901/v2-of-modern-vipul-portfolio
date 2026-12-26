import { AnimatePresence, motion } from 'framer-motion'
import { ABOUT_CONTENT } from '../../data/about'
import { useTheme } from '../../context/ThemeContext'

interface MaharashtraMarkProps {
  className?: string
}

export function MaharashtraMark({ className = '' }: MaharashtraMarkProps) {
  const { isDark } = useTheme()

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.78, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative select-none ${className}`}
      title="Maharashtra — Parola, Jalgaon"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-[#eb610e]/0 blur-2xl transition-all duration-700 group-hover:bg-[#eb610e]/14 dark:group-hover:bg-[#ea6a19]/20"
      />
      <AnimatePresence mode="wait" initial={false}>
        <motion.img
          key={isDark ? 'mark-dark' : 'mark-light'}
          src={isDark ? ABOUT_CONTENT.maharashtraMarkDarkSrc : ABOUT_CONTENT.maharashtraMarkLightSrc}
          alt="Outline of Maharashtra featuring a traditional Maratha fort gate"
          width={400}
          height={300}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className={`animate-emblem-float relative h-auto w-full object-contain transition-all duration-500 group-hover:scale-[1.03] ${
            isDark
              ? 'brightness-[1.12] group-hover:brightness-125'
              : 'contrast-[1.12] saturate-[1.28]'
          }`}
          draggable={false}
        />
      </AnimatePresence>
    </motion.div>
  )
}
