import { type RefObject } from 'react'
import { AnimatePresence, motion, type MotionValue, useMotionValue, useTransform } from 'framer-motion'
import { ABOUT_CONTENT } from '../../data/about'
import { useTheme } from '../../context/ThemeContext'
import { SunlitAtmosphere } from './SunlitAtmosphere'
import { CloudMistLayer } from './CloudMistLayer'
import { LivingFortLayer } from './LivingFortLayer'
import { AtmosphereCanvas } from '../about/AtmosphereCanvas'

interface LivingSahyadriSceneProps {
  variant?: 'hero' | 'ambient'
  pointerX?: MotionValue<number>
  pointerY?: MotionValue<number>
  fortLayerRef?: RefObject<HTMLDivElement | null>
  mountainLayerRef?: RefObject<HTMLDivElement | null>
}

/**
 * Continuous cinematic Maharashtra environment shared across the portfolio:
 *   Plane 0: Shifting morning sunbeams / sunset horizon sky
 *   Plane 1: Drifting cloud & Sahyadri valley mist ribbons
 *   Plane 2: Living Maratha hill fort (breeze-rippled flag & swaying foliage)
 *   Plane 3: Layered Sahyadri mountain horizon with optical depth parallax
 *   Plane 4: Depth-scaled atmospheric dust motes / dusk embers
 */
export function LivingSahyadriScene({
  variant = 'hero',
  pointerX,
  pointerY,
  fortLayerRef,
  mountainLayerRef,
}: LivingSahyadriSceneProps) {
  const { isDark } = useTheme()
  const fallbackX = useMotionValue(0)
  const fallbackY = useMotionValue(0)
  const px = pointerX ?? fallbackX
  const py = pointerY ?? fallbackY

  // Distant Sahyadri mountain range moves subtly slower/opposite to foreground portrait
  const mountainX = useTransform(px, [-1, 1], [-8, 8])
  const mountainY = useTransform(py, [-1, 1], [-5, 5])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Plane 0: Shifting sunlight & ambient sky */}
      <SunlitAtmosphere />

      {/* Plane 1: Living Maratha hill fort + gentle flag & tree breeze (hero variant) */}
      {variant === 'hero' && (
        <div
          ref={fortLayerRef}
          className="pointer-events-none absolute inset-0 z-[1] will-change-transform"
        >
          <LivingFortLayer pointerX={px} pointerY={py} />
        </div>
      )}

      {/* Plane 2: Slowly drifting mountain clouds & valley mist */}
      <CloudMistLayer />

      {/* Plane 3: Panoramic Sahyadri mountain range with pointer + scroll depth */}
      <div
        ref={mountainLayerRef}
        className={`pointer-events-none absolute inset-x-0 bottom-[-2%] z-[2] overflow-hidden will-change-transform ${
          variant === 'hero'
            ? 'h-[40vh] min-h-[250px] max-h-[450px] lg:h-[48vh] lg:max-h-[480px]'
            : 'h-[38vh] min-h-[220px] max-h-[400px] opacity-80'
        }`}
      >
        <motion.div
          style={{ x: mountainX, y: mountainY }}
          className="h-full w-[104%] -ml-[2%] will-change-transform"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.div
                key="mountains-dark"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <img
                  src={ABOUT_CONTENT.mountainsDarkSrc}
                  alt=""
                  className="mask-sahyadri-top h-full w-full select-none object-cover object-[center_bottom] opacity-95 brightness-[1.12] saturate-[1.08]"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b0a] via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0c0b0a]/72 via-transparent to-[#0c0b0a]/25" />
              </motion.div>
            ) : (
              <motion.div
                key="mountains-light"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <img
                  src={ABOUT_CONTENT.mountainsLightSrc}
                  alt=""
                  className="mask-sahyadri-top h-full w-full select-none object-cover object-[center_bottom] opacity-92"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#fbf7f2]/90 via-[#fbf7f2]/18 to-transparent lg:w-[46%]" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Plane 4: Depth-layered wind-drifting dust motes / dusk embers */}
      <AtmosphereCanvas />
    </div>
  )
}
