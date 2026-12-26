import { AnimatePresence, motion, type MotionValue, useTransform } from 'framer-motion'
import { ABOUT_CONTENT } from '../../data/about'
import { useTheme } from '../../context/ThemeContext'

interface LivingFortLayerProps {
  pointerX: MotionValue<number>
  pointerY: MotionValue<number>
}

/**
 * Midground Maratha hill fort layer with:
 *   - Smooth Light <-> Dark crossfade
 *   - Subtle camera breath
 *   - Pixel-locked saffron flag breeze (localized soft radial mask)
 *   - Subtle hillside tree/foliage sway (localized soft radial mask)
 *   - Gentle pointer parallax depth
 */
export function LivingFortLayer({ pointerX, pointerY }: LivingFortLayerProps) {
  const { isDark } = useTheme()

  const fortX = useTransform(pointerX, [-1, 1], [-5, 5])
  const fortY = useTransform(pointerY, [-1, 1], [-4, 4])

  return (
    <motion.div
      style={{ x: fortX, y: fortY }}
      className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.div
            key="fort-dark"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="animate-camera-breath absolute inset-0 will-change-transform"
          >
            {/* Base Dusk Fort */}
            <img
              src={ABOUT_CONTENT.fortBgDarkSrc}
              alt=""
              className="mask-fort-dark h-full w-full object-cover object-[22%_34%] opacity-95 brightness-[1.08] sm:object-[18%_32%] lg:w-[88%] lg:object-[left_center] xl:w-[84%]"
              draggable={false}
            />

            {/* Gentle Saffron Bhagwa Flag Breeze (pixel-locked to mast) */}
            <img
              src={ABOUT_CONTENT.fortBgDarkSrc}
              alt=""
              aria-hidden="true"
              className="animate-flag-breeze pointer-events-none absolute inset-0 h-full w-full object-cover object-[22%_34%] opacity-90 brightness-[1.12] sm:object-[18%_32%] lg:w-[88%] lg:object-[left_center] xl:w-[84%]"
              style={{
                transformOrigin: '23% 23%',
                WebkitMaskImage:
                  'radial-gradient(ellipse 8% 7.5% at 25.5% 22%, black 35%, transparent 76%)',
                maskImage:
                  'radial-gradient(ellipse 8% 7.5% at 25.5% 22%, black 35%, transparent 76%)',
              }}
              draggable={false}
            />

            {/* Subtle Hillside Foliage Sway */}
            <img
              src={ABOUT_CONTENT.fortBgDarkSrc}
              alt=""
              aria-hidden="true"
              className="animate-foliage-sway pointer-events-none absolute inset-0 h-full w-full object-cover object-[22%_34%] opacity-65 sm:object-[18%_32%] lg:w-[88%] lg:object-[left_center] xl:w-[84%]"
              style={{
                transformOrigin: '18% 78%',
                WebkitMaskImage:
                  'radial-gradient(ellipse 26% 22% at 17% 74%, black 30%, transparent 74%)',
                maskImage:
                  'radial-gradient(ellipse 26% 22% at 17% 74%, black 30%, transparent 74%)',
              }}
              draggable={false}
            />

            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0c0b0a]/28 to-[#0c0b0a]" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0c0b0a]/72 via-transparent to-[#0c0b0a]/90" />
          </motion.div>
        ) : (
          <motion.div
            key="fort-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="animate-camera-breath absolute left-[-10%] top-[4%] w-[96%] max-w-[920px] will-change-transform sm:left-[-8%] sm:top-[5%] sm:w-[78%] lg:left-[-5%] lg:top-[7%] lg:w-[58%] xl:left-[-3%] xl:w-[54%]"
          >
            {/* Base Sunlit Fort */}
            <img
              src={ABOUT_CONTENT.fortBgLightSrc}
              alt=""
              className="h-auto w-full select-none object-contain object-left-top opacity-96"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to bottom, black 0%, black 76%, transparent 99%)',
                maskImage:
                  'linear-gradient(to bottom, black 0%, black 76%, transparent 99%)',
              }}
              draggable={false}
            />

            {/* Gentle Saffron Bhagwa Flag Breeze (pixel-locked to mast) */}
            <img
              src={ABOUT_CONTENT.fortBgLightSrc}
              alt=""
              aria-hidden="true"
              className="animate-flag-breeze pointer-events-none absolute inset-0 h-auto w-full select-none object-contain object-left-top opacity-95"
              style={{
                transformOrigin: '19.5% 14%',
                WebkitMaskImage:
                  'radial-gradient(ellipse 8.5% 7.5% at 22.5% 13.5%, black 35%, transparent 76%)',
                maskImage:
                  'radial-gradient(ellipse 8.5% 7.5% at 22.5% 13.5%, black 35%, transparent 76%)',
              }}
              draggable={false}
            />

            {/* Subtle Hillside Trees & Foliage Breeze */}
            <img
              src={ABOUT_CONTENT.fortBgLightSrc}
              alt=""
              aria-hidden="true"
              className="animate-foliage-sway pointer-events-none absolute inset-0 h-auto w-full select-none object-contain object-left-top opacity-70"
              style={{
                transformOrigin: '22% 84%',
                WebkitMaskImage:
                  'radial-gradient(ellipse 30% 22% at 22% 76%, black 32%, transparent 74%)',
                maskImage:
                  'radial-gradient(ellipse 30% 22% at 22% 76%, black 32%, transparent 74%)',
              }}
              draggable={false}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
