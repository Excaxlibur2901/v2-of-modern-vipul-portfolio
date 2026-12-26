import { type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { LivingSahyadriScene } from '../components/environment/LivingSahyadriScene'

interface ComingChapterPageProps {
  eyebrow: string
  title: string
  accentWord: string
  description: string
  architectureNote?: string
}

export function ComingChapterPage({
  eyebrow,
  title,
  accentWord,
  description,
  architectureNote,
}: ComingChapterPageProps) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const pointerX = useSpring(rawX, { stiffness: 70, damping: 24 })
  const pointerY = useSpring(rawY, { stiffness: 70, damping: 24 })

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    rawX.set(((e.clientX - rect.left) / rect.width) * 2 - 1)
    rawY.set(((e.clientY - rect.top) / rect.height) * 2 - 1)
  }

  return (
    <motion.section
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        rawX.set(0)
        rawY.set(0)
      }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#fbf7f2] pt-[5rem] transition-colors duration-900 dark:bg-[#0c0b0a]"
    >
      {/* Continuous ambient Sahyadri world across pages */}
      <LivingSahyadriScene
        variant="ambient"
        pointerX={pointerX}
        pointerY={pointerY}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-14">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3.5">
            <span className="font-bold text-[#eb610e]">/</span>
            <span className="text-[0.8rem] font-semibold uppercase tracking-[0.2em] text-[#2e2924] dark:text-[#cfc4b5]">
              {eyebrow}
            </span>
            <span className="h-[1.5px] w-24 bg-[#14110e]/35 dark:bg-[#f4ede2]/25" />
          </div>

          <h1 className="mt-5 font-serif text-[clamp(2.5rem,5.4vw,4.15rem)] font-bold italic leading-[1.06] tracking-[-0.025em] text-[#14110e] dark:text-[#f4ede2]">
            {title} <span className="text-[#eb610e]">{accentWord}.</span>
          </h1>

          <p className="mt-5 text-[1.05rem] leading-[1.72] text-[#3d352d] dark:text-[#cfc4b5]/92">
            {description}
          </p>

          {architectureNote && (
            <div className="mt-7 inline-flex items-start gap-3 rounded-xl border border-[#eb610e]/30 bg-[#fffcf7]/90 px-4 py-3.5 text-[0.86rem] leading-relaxed text-[#3d352d] shadow-sm backdrop-blur-sm dark:bg-[#15110e]/80 dark:text-[#d9cfc1]">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#eb610e]" />
              <span>{architectureNote}</span>
            </div>
          )}

          <div className="mt-10">
            <Link
              to="/about"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#eb610e]/50 bg-[#eb610e]/10 px-6 py-3 text-[0.88rem] font-semibold text-[#c34a06] transition-all duration-300 hover:bg-[#eb610e] hover:text-white dark:border-[#ea6a19]/55 dark:bg-[#ea6a19]/12 dark:text-[#f4ede2] dark:hover:bg-[#ea6a19] dark:hover:text-[#0c0b0a]"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              <span>Back to About</span>
            </Link>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
