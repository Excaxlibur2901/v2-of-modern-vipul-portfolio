import { motion, type MotionValue, useTransform } from 'framer-motion'
import { ABOUT_CONTENT } from '../../data/about'
import { useTheme } from '../../context/ThemeContext'

interface CharacterStageProps {
  pointerX: MotionValue<number>
  pointerY: MotionValue<number>
}

/**
 * Left-column portrait composite adapting across both Warm Ivory (Light)
 * and Charcoal Cinematic (Dark) modes using true alpha-transparent PNG layers.
 * Portrait image is kept free of subpixel transforms, scaling, and CSS filters
 * so facial details remain 100% sharp at native resolution.
 */
export function CharacterStage({ pointerX, pointerY }: CharacterStageProps) {
  const { isDark, transitionPhase } = useTheme()
  const isWarmHorizon = transitionPhase === 'dusk' || transitionPhase === 'dawn'

  const arcX = useTransform(pointerX, [-1, 1], [-10, 10])
  const arcY = useTransform(pointerY, [-1, 1], [-6, 6])

  const discX = useTransform(pointerX, [-1, 1], [-6, 6])
  const discY = useTransform(pointerY, [-1, 1], [-5, 5])

  return (
    <div
      className="relative mx-auto flex w-full max-w-[335px] items-end justify-center sm:max-w-[435px] lg:mx-0 lg:max-w-[515px] xl:max-w-[565px]"
      data-character-stage
    >
      {/* Layer 1: Ambient saffron aura behind disc */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-[52%] top-[24%] h-[56%] w-[76%] -translate-x-1/2 rounded-full blur-2xl transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isWarmHorizon
            ? 'scale-110 bg-[radial-gradient(circle,rgba(235,97,14,0.38)_0%,rgba(244,142,54,0.22)_46%,transparent_74%)]'
            : isDark
              ? 'bg-[radial-gradient(circle,rgba(234,106,25,0.34)_0%,rgba(184,68,9,0.14)_46%,transparent_74%)]'
              : 'bg-[radial-gradient(circle,rgba(235,97,14,0.18)_0%,rgba(246,162,92,0.09)_46%,transparent_72%)]'
        }`}
      />

      {/* Layer 1b: Dynamic sweeping diagonal saffron dry-brush swoosh behind waist */}
      <motion.div
        aria-hidden="true"
        style={{ x: arcX, y: arcY }}
        initial={{ opacity: 0, rotate: -14 }}
        whileInView={{ opacity: isDark ? 0.28 : 0.92, rotate: -10 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -left-[22%] bottom-[8%] z-[1] w-[96%] max-w-[520px] select-none sm:-left-[20%] lg:-left-[24%] lg:bottom-[9%]"
      >
        <img
          src={ABOUT_CONTENT.brushArcSrc}
          alt=""
          width={640}
          height={640}
          className="h-auto w-full object-contain saturate-[1.08]"
          draggable={false}
        />
      </motion.div>

      {/* Layer 2: Painted saffron brush-stroke sun disc */}
      <motion.div
        aria-hidden="true"
        style={{ x: discX, y: discY }}
        data-parallax-disc
        initial={{ opacity: 0, rotate: -6 }}
        whileInView={{ opacity: 1, rotate: -2 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-[18%] top-[1%] z-[2] w-[82%] max-w-[465px] select-none sm:left-[20%] sm:top-[2%] lg:left-[22%] lg:top-[2%] lg:w-[82%]"
      >
        <img
          src={ABOUT_CONTENT.sunDiscSrc}
          alt=""
          width={600}
          height={600}
          className={`h-auto w-full object-contain transition-all duration-500 ${
            isDark
              ? 'brightness-[1.04] saturate-[1.08]'
              : 'brightness-[1.06] saturate-[1.14]'
          }`}
          draggable={false}
        />
      </motion.div>

      {/* Layer 3: Vipul Ahirrao's studio portrait cutout — kept crisp without transforms or filters */}
      <motion.div
        data-parallax-portrait
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-[3] w-[92%] sm:w-[94%] lg:w-full"
      >
        <img
          src={ABOUT_CONTENT.portraitSrc}
          alt={ABOUT_CONTENT.portraitAlt}
          width={1086}
          height={1448}
          className="mask-portrait-ivory relative block h-auto w-full select-none object-contain object-bottom"
          loading="eager"
          decoding="sync"
          draggable={false}
        />
      </motion.div>
    </div>
  )
}
