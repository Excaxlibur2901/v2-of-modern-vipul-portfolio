import { motion } from 'framer-motion'

interface SectionEyebrowProps {
  label: string
  delay?: number
  className?: string
  lineWidthClass?: string
}

export function SectionEyebrow({
  label,
  delay = 0,
  className = '',
  lineWidthClass = 'w-24 sm:w-32',
}: SectionEyebrowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-center gap-3.5 ${className}`}
    >
      <span
        aria-hidden="true"
        className="text-[1rem] font-bold leading-none text-[#eb610e]"
      >
        /
      </span>
      <span className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-[#14110e] transition-colors duration-400 dark:text-[#e7ddd0] sm:text-[0.85rem]">
        {label}
      </span>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.78, delay: delay + 0.12, ease: [0.22, 1, 0.36, 1] }}
        className={`h-[1.5px] origin-left bg-gradient-to-r from-[#14110e]/75 via-[#14110e]/45 to-transparent transition-colors duration-400 dark:from-[#f4ede2]/45 dark:via-[#f4ede2]/25 ${lineWidthClass}`}
      />
    </motion.div>
  )
}
