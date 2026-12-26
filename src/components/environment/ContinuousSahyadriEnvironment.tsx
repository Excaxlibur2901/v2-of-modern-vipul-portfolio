import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ABOUT_CONTENT } from '../../data/about'
import { useTheme } from '../../context/ThemeContext'
import { useScrollController } from '../../context/ScrollContext'
import { AtmosphereCanvas } from '../about/AtmosphereCanvas'

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}

function range(p: number, start: number, end: number) {
  return clamp01((p - start) / (end - start))
}

/**
 * Global Continuous Sahyadri Day-Cycle Environment.
 *
 * Dark Mode:  Sunset (0.00) -> Golden Hour (0.20) -> Twilight (0.42) -> Blue Hour (0.65) -> Midnight (0.85+)
 * Light Mode: Early Dawn (0.00) -> Sunrise (0.24) -> Morning (0.52) -> Golden Afternoon (0.78+)
 *
 * Note: The Maratha hill fort stays anchored cleanly in the opening prologue & About
 * chapters (0.00 -> 0.34) rather than repeating behind every section; middle and closing
 * chapters transition into open Sahyadri ridge silhouettes, topographic contour lines,
 * and atmospheric sky/celestial lighting.
 */
export function ContinuousSahyadriEnvironment() {
  const { isDark, transitionPhase } = useTheme()
  const { scrollProgressRef, subscribeProgress } = useScrollController()
  const isTransitioning = transitionPhase !== 'idle'

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const pointerX = useSpring(rawX, { stiffness: 52, damping: 24, mass: 0.9 })
  const pointerY = useSpring(rawY, { stiffness: 52, damping: 24, mass: 0.9 })
  const fortMouseX = useTransform(pointerX, [-1, 1], [-7, 7])
  const fortMouseY = useTransform(pointerY, [-1, 1], [-4, 4])
  const mountainMouseX = useTransform(pointerX, [-1, 1], [-10, 10])
  const mountainMouseY = useTransform(pointerY, [-1, 1], [-5, 5])

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      rawX.set((e.clientX / Math.max(1, window.innerWidth)) * 2 - 1)
      rawY.set((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1)
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [rawX, rawY])

  // Dark Mode Sky Stages
  const darkGoldenHourRef = useRef<HTMLDivElement | null>(null)
  const darkTwilightRef = useRef<HTMLDivElement | null>(null)
  const darkBlueHourRef = useRef<HTMLDivElement | null>(null)
  const darkMidnightRef = useRef<HTMLDivElement | null>(null)
  const darkSunsetHorizonRef = useRef<HTMLDivElement | null>(null)
  const darkMoonGlowRef = useRef<HTMLDivElement | null>(null)
  const darkMoonOrbRef = useRef<HTMLDivElement | null>(null)

  // Light Mode Sky Stages (Early Morning -> Sunrise -> Morning -> Afternoon)
  const lightSunriseRef = useRef<HTMLDivElement | null>(null)
  const lightMorningRef = useRef<HTMLDivElement | null>(null)
  const lightAfternoonRef = useRef<HTMLDivElement | null>(null)
  const lightHorizonGlowRef = useRef<HTMLDivElement | null>(null)
  const lightSunOrbRef = useRef<HTMLDivElement | null>(null)
  const lightSunbeamRef = useRef<HTMLDivElement | null>(null)
  const lightHazeRef = useRef<HTMLDivElement | null>(null)
  const lightValleyMistRef = useRef<HTMLDivElement | null>(null)
  const lightMistGoldRef = useRef<HTMLDivElement | null>(null)

  // Shared Architectural Planes
  const cloudWarmRef = useRef<HTMLDivElement | null>(null)
  const cloudCoolRef = useRef<HTMLDivElement | null>(null)
  const fortLayerRef = useRef<HTMLDivElement | null>(null)
  const contourLayerRef = useRef<HTMLDivElement | null>(null)
  const mountainLayerRef = useRef<HTMLDivElement | null>(null)
  const mountainImgWrapRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const applyProgress = (p: number) => {
      // ==================== DARK MODE 5-STAGE CYCLE ====================
      const goldenHourIn = range(p, 0.08, 0.24) * (1 - range(p, 0.34, 0.52))
      const twilightIn = range(p, 0.28, 0.46) * (1 - range(p, 0.58, 0.76))
      const blueHourIn = range(p, 0.54, 0.7) * (1 - range(p, 0.78, 0.94))
      const midnightIn = range(p, 0.74, 0.94)

      const sunsetFade = 1 - range(p, 0.08, 0.48)
      const moonIn = range(p, 0.68, 0.96)

      if (darkGoldenHourRef.current) darkGoldenHourRef.current.style.opacity = goldenHourIn.toFixed(3)
      if (darkTwilightRef.current) darkTwilightRef.current.style.opacity = twilightIn.toFixed(3)
      if (darkBlueHourRef.current) darkBlueHourRef.current.style.opacity = blueHourIn.toFixed(3)
      if (darkMidnightRef.current) darkMidnightRef.current.style.opacity = midnightIn.toFixed(3)

      if (darkSunsetHorizonRef.current) {
        darkSunsetHorizonRef.current.style.opacity = sunsetFade.toFixed(3)
        darkSunsetHorizonRef.current.style.transform = `translate3d(0, ${(p * 28).toFixed(2)}vh, 0) scale(${(1 - p * 0.1).toFixed(3)})`
      }
      if (darkMoonGlowRef.current) {
        darkMoonGlowRef.current.style.opacity = (moonIn * 0.95).toFixed(3)
      }
      if (darkMoonOrbRef.current) {
        darkMoonOrbRef.current.style.opacity = moonIn.toFixed(3)
        darkMoonOrbRef.current.style.transform = `translate3d(0, ${((1 - moonIn) * 32).toFixed(1)}px, 0)`
      }

      // ==================== LIGHT MODE 4-STAGE CYCLE ====================
      // Warm Ivory (#FFF8F2) & Soft Peach (#FCEDE3) foundation with subtle pastel-blue upper sky
      const sunriseIn = range(p, 0.1, 0.3)
      const morningIn = range(p, 0.32, 0.58)
      const afternoonIn = range(p, 0.62, 0.92)

      // Faint warm glow at early morning -> warm peach horizon at sunrise -> gentle afternoon warmth
      const horizonGlowOpacity =
        0.34 + range(p, 0.08, 0.28) * 0.46 - range(p, 0.42, 0.78) * 0.32

      // Subtle cool haze strictly in distant mountain band, fading as morning clears
      const hazeOpacity = 0.65 * (1 - range(p, 0.12, 0.46))

      // Cool morning mist -> illuminated warm peach-gold mist -> lifts in morning
      const valleyMistOpacity = 0.85 * (1 - range(p, 0.2, 0.64) * 0.88)
      const mistGoldOpacity =
        range(p, 0.1, 0.3) * (1 - range(p, 0.44, 0.72)) * 0.78

      if (lightSunriseRef.current) lightSunriseRef.current.style.opacity = sunriseIn.toFixed(3)
      if (lightMorningRef.current) lightMorningRef.current.style.opacity = morningIn.toFixed(3)
      if (lightAfternoonRef.current) lightAfternoonRef.current.style.opacity = afternoonIn.toFixed(3)
      if (lightHorizonGlowRef.current) {
        lightHorizonGlowRef.current.style.opacity = clamp01(horizonGlowOpacity).toFixed(3)
      }
      if (lightHazeRef.current) {
        lightHazeRef.current.style.opacity = clamp01(hazeOpacity).toFixed(3)
      }
      if (lightMistGoldRef.current) {
        lightMistGoldRef.current.style.opacity = clamp01(mistGoldOpacity).toFixed(3)
      }

      if (lightSunOrbRef.current) {
        const sunX = p * 46
        const sunY = -p * 44
        const sunScale = 0.92 + p * 0.26
        const sunOpacity = 0.34 + range(p, 0.1, 0.34) * 0.52 - afternoonIn * 0.08
        lightSunOrbRef.current.style.transform = `translate3d(${sunX.toFixed(2)}vw, ${sunY.toFixed(2)}vh, 0) scale(${sunScale.toFixed(3)})`
        lightSunOrbRef.current.style.opacity = clamp01(sunOpacity).toFixed(3)
      }
      if (lightSunbeamRef.current) {
        const beamOpacity = 0.2 + sunriseIn * 0.35 + morningIn * 0.16
        lightSunbeamRef.current.style.opacity = clamp01(beamOpacity).toFixed(3)
        lightSunbeamRef.current.style.transform = `translate3d(${(p * 22).toFixed(2)}vw, ${(-p * 8).toFixed(2)}vh, 0) rotate(${(-20 + p * 16).toFixed(2)}deg)`
      }
      if (lightValleyMistRef.current) {
        lightValleyMistRef.current.style.opacity = clamp01(valleyMistOpacity).toFixed(3)
      }

      // ==================== SHARED LANDSCAPE LAYERS ====================
      if (cloudWarmRef.current) {
        cloudWarmRef.current.style.opacity = (1 - range(p, 0.26, 0.72) * 0.82).toFixed(3)
      }
      if (cloudCoolRef.current) {
        cloudCoolRef.current.style.opacity = range(p, 0.3, 0.8).toFixed(3)
      }

      // Fort appears in Home & About (0.00 -> 0.34), then gracefully dissolves into mist/sky
      if (fortLayerRef.current) {
        const fortVisibility = 1 - range(p, 0.18, 0.38)
        const fortDriftY = p * 14
        const fortScale = 1 + p * 0.08
        fortLayerRef.current.style.opacity = fortVisibility.toFixed(3)
        fortLayerRef.current.style.transform = `translate3d(0, ${fortDriftY.toFixed(2)}vh, 0) scale(${fortScale.toFixed(3)})`
      }

      // Topographic Sahyadri contour lines subtly emerge in middle chapters (0.28 -> 0.88)
      if (contourLayerRef.current) {
        const contourIn = range(p, 0.25, 0.44) * (1 - range(p, 0.84, 1.0) * 0.45)
        contourLayerRef.current.style.opacity = contourIn.toFixed(3)
        contourLayerRef.current.style.transform = `translate3d(0, ${(-p * 18).toFixed(1)}px, 0)`
      }

      // Continuous Sahyadri foothills along bottom horizon with natural depth & color grading
      if (mountainLayerRef.current) {
        mountainLayerRef.current.style.transform = `translate3d(0, ${(-p * 3.2).toFixed(2)}vh, 0)`
      }
      if (mountainImgWrapRef.current) {
        if (isDark) {
          const brightness = 1.08 - range(p, 0.16, 0.92) * 0.56
          const saturate = 1.06 - range(p, 0.16, 0.92) * 0.48
          mountainImgWrapRef.current.style.filter = `brightness(${brightness.toFixed(2)}) saturate(${saturate.toFixed(2)})`
        } else {
          const brightness = 0.91 + range(p, 0.16, 0.88) * 0.14
          const contrast = 0.92 + range(p, 0.16, 0.88) * 0.12
          const saturate = 0.84 + range(p, 0.16, 0.9) * 0.42
          mountainImgWrapRef.current.style.filter = `brightness(${brightness.toFixed(2)}) contrast(${contrast.toFixed(2)}) saturate(${saturate.toFixed(2)})`
        }
      }
    }

    return subscribeProgress(applyProgress)
  }, [subscribeProgress, isDark])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* ===================== SKY GRADIENTS ===================== */}
      {isDark ? (
        <div className="absolute inset-0">
          {/* Stage 1: Sunset */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#1f100b_0%,#491d0e_34%,#883713_68%,#130c09_100%)]" />

          {/* Stage 2: Golden Hour */}
          <div
            ref={darkGoldenHourRef}
            style={{ opacity: 0 }}
            className="absolute inset-0 bg-[linear-gradient(180deg,#1b1111_0%,#3a1b12_38%,#662d14_72%,#120d0b_100%)] will-change-[opacity]"
          />

          {/* Stage 3: Twilight */}
          <div
            ref={darkTwilightRef}
            style={{ opacity: 0 }}
            className="absolute inset-0 bg-[linear-gradient(180deg,#100e1c_0%,#1f1428_44%,#2c1922_78%,#0e0c0d_100%)] will-change-[opacity]"
          />

          {/* Stage 4: Blue Hour */}
          <div
            ref={darkBlueHourRef}
            style={{ opacity: 0 }}
            className="absolute inset-0 bg-[linear-gradient(180deg,#080f20_0%,#0d1832_46%,#111c30_80%,#090b10_100%)] will-change-[opacity]"
          />

          {/* Stage 5: Midnight */}
          <div
            ref={darkMidnightRef}
            style={{ opacity: 0 }}
            className="absolute inset-0 bg-[linear-gradient(180deg,#03050a_0%,#060a14_48%,#090d16_82%,#07080b_100%)] will-change-[opacity]"
          />

          {/* Sunset / Golden-Hour horizon glow */}
          <div
            ref={darkSunsetHorizonRef}
            className="absolute inset-x-[-10%] bottom-[-8%] h-[68vh] bg-[radial-gradient(66%_56%_at_34%_78%,rgba(238,108,24,0.46)_0%,rgba(196,72,12,0.2)_42%,transparent_76%)] blur-2xl will-change-transform"
          />

          {/* Midnight gentle cool moonlight */}
          <div
            ref={darkMoonGlowRef}
            style={{ opacity: 0 }}
            className="absolute inset-0 bg-[radial-gradient(54%_46%_at_80%_18%,rgba(165,198,255,0.16)_0%,rgba(96,132,205,0.06)_48%,transparent_76%)] will-change-[opacity]"
          />

          {/* Subtle moon orb */}
          <div
            ref={darkMoonOrbRef}
            style={{ opacity: 0 }}
            className="absolute right-[9%] top-[13%] h-12 w-12 rounded-full bg-[radial-gradient(circle_at_38%_38%,#f6f9ff_0%,#d4e3ff_46%,rgba(166,196,255,0.1)_76%,transparent_100%)] shadow-[0_0_48px_10px_rgba(176,208,255,0.2)] will-change-transform sm:right-[12%] sm:top-[14%] sm:h-14 sm:w-14"
          />
        </div>
      ) : (
        <div className="absolute inset-0 bg-[#FFF8F2]">
          {/* Stage 1: Early Morning — subtle pastel blue upper sky blending into warm ivory & soft peach */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#BFD2E4_0%,#DAE4ED_18%,#FFF8F2_48%,#FCEDE3_100%)]" />

          {/* Subtle blue-grey atmospheric haze restricted to distant mountain horizon */}
          <div
            ref={lightHazeRef}
            className="absolute inset-x-0 bottom-0 h-[40vh] bg-[linear-gradient(180deg,transparent_0%,rgba(164,178,194,0.16)_48%,rgba(252,237,227,0.52)_100%)] will-change-[opacity]"
          />

          {/* Stage 2: Sunrise — softer pastel upper sky + warm peach & cream horizon */}
          <div
            ref={lightSunriseRef}
            style={{ opacity: 0 }}
            className="absolute inset-0 bg-[linear-gradient(180deg,#CEDEEB_0%,#EAEAE8_20%,#FFF8F2_46%,#FCEDE3_82%,#F9DFCC_100%)] will-change-[opacity]"
          />

          {/* Stage 3: Morning — blue reduces gently as warm golden ivory daylight expands */}
          <div
            ref={lightMorningRef}
            style={{ opacity: 0 }}
            className="absolute inset-0 bg-[linear-gradient(180deg,#DAE7F2_0%,#F2EFEA_20%,#FFF8F2_46%,#FCEDE3_100%)] will-change-[opacity]"
          />

          {/* Stage 4: Afternoon — warm ivory & soft peach daylight with whisper-light upper sky */}
          <div
            ref={lightAfternoonRef}
            style={{ opacity: 0 }}
            className="absolute inset-0 bg-[linear-gradient(180deg,#E8EFF5_0%,#FAF4EE_18%,#FFF8F2_42%,#FCEDE3_100%)] will-change-[opacity]"
          />

          {/* Horizon warm peach & soft golden glow */}
          <div
            ref={lightHorizonGlowRef}
            className="absolute inset-x-[-10%] bottom-[-6%] h-[52vh] bg-[radial-gradient(66%_54%_at_24%_84%,rgba(243,148,82,0.34)_0%,rgba(252,216,184,0.32)_46%,transparent_76%)] blur-2xl will-change-[opacity]"
          />

          {/* Rising Sun orb — natural golden solar radiance */}
          <div
            ref={lightSunOrbRef}
            className="absolute bottom-[16%] left-[12%] h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(255,248,228,0.94)_0%,rgba(248,208,142,0.42)_42%,rgba(243,166,104,0.12)_66%,transparent_80%)] blur-xl will-change-transform sm:h-60 sm:w-60"
          />

          {/* Diagonal warm golden sunlight shafts */}
          <div
            ref={lightSunbeamRef}
            className="absolute -left-[12%] -top-[16%] h-[95vh] w-[78vw] origin-top-left bg-[linear-gradient(125deg,rgba(255,244,218,0.46)_0%,rgba(250,214,168,0.18)_38%,transparent_72%)] blur-2xl will-change-transform"
          />

          {/* Subtle cohesive warm cream/peach atmospheric veil */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,248,242,0.12)_0%,rgba(255,248,242,0.32)_52%,rgba(252,237,227,0.28)_100%)]" />
        </div>
      )}

      {/* Dawn / Dusk Theme Switch Bloom */}
      <div
        className={`absolute inset-0 transition-opacity duration-900 ${
          isTransitioning
            ? 'opacity-100 bg-[radial-gradient(58%_48%_at_50%_72%,rgba(235,97,14,0.16)_0%,transparent_70%)]'
            : 'opacity-0'
        }`}
      />

      {/* ===================== PROLOGUE FORT (HOME & ABOUT ONLY) ===================== */}
      <div
        ref={fortLayerRef}
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden will-change-[transform,opacity]"
      >
        <motion.div
          style={{ x: fortMouseX, y: fortMouseY }}
          className="h-full w-full will-change-transform"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.div
                key="env-fort-dark"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="animate-camera-breath absolute inset-0 will-change-transform"
              >
                <img
                  src={ABOUT_CONTENT.fortBgDarkSrc}
                  alt=""
                  className="mask-fort-dark h-full w-full object-cover object-[22%_34%] opacity-88 brightness-[1.05] sm:object-[18%_32%] lg:w-[88%] lg:object-[left_center] xl:w-[84%]"
                  draggable={false}
                />
                <img
                  src={ABOUT_CONTENT.fortBgDarkSrc}
                  alt=""
                  aria-hidden="true"
                  className="animate-flag-breeze pointer-events-none absolute inset-0 h-full w-full object-cover object-[22%_34%] opacity-85 brightness-[1.1] sm:object-[18%_32%] lg:w-[88%] lg:object-[left_center] xl:w-[84%]"
                  style={{
                    transformOrigin: '23% 23%',
                    WebkitMaskImage:
                      'radial-gradient(ellipse 8% 7.5% at 25.5% 22%, black 35%, transparent 76%)',
                    maskImage:
                      'radial-gradient(ellipse 8% 7.5% at 25.5% 22%, black 35%, transparent 76%)',
                  }}
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0c0b0a]/30 to-[#0c0b0a]/92" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0c0b0a]/50 via-transparent to-[#0c0b0a]/85" />
              </motion.div>
            ) : (
              <motion.div
                key="env-fort-light"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="animate-camera-breath absolute left-[-10%] top-[6%] w-[96%] max-w-[920px] will-change-transform sm:left-[-8%] sm:top-[6%] sm:w-[78%] lg:left-[-5%] lg:top-[8%] lg:w-[58%] xl:left-[-3%] xl:w-[54%]"
              >
                <img
                  src={ABOUT_CONTENT.fortBgLightSrc}
                  alt=""
                  className="h-auto w-full select-none object-contain object-left-top opacity-92"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(to bottom, black 0%, black 75%, transparent 99%)',
                    maskImage:
                      'linear-gradient(to bottom, black 0%, black 75%, transparent 99%)',
                  }}
                  draggable={false}
                />
                <img
                  src={ABOUT_CONTENT.fortBgLightSrc}
                  alt=""
                  aria-hidden="true"
                  className="animate-flag-breeze pointer-events-none absolute inset-0 h-auto w-full select-none object-contain object-left-top opacity-90"
                  style={{
                    transformOrigin: '19.5% 14%',
                    WebkitMaskImage:
                      'radial-gradient(ellipse 8.5% 7.5% at 22.5% 13.5%, black 35%, transparent 76%)',
                    maskImage:
                      'radial-gradient(ellipse 8.5% 7.5% at 22.5% 13.5%, black 35%, transparent 76%)',
                  }}
                  draggable={false}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ===================== SAHYADRI TOPOGRAPHIC CONTOURS (MIDGROUND CHAPTERS) ===================== */}
      <div
        ref={contourLayerRef}
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden will-change-[opacity,transform]"
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className={`h-full w-full ${
            isDark ? 'text-[#f4ede2]/[0.035]' : 'text-[#14110e]/[0.035]'
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M-80 220 C 260 150, 480 290, 860 210 C 1140 150, 1320 240, 1540 190" />
          <path d="M-60 265 C 290 195, 510 335, 880 250 C 1160 190, 1340 280, 1540 235" />
          <path d="M-40 315 C 320 245, 540 385, 910 295 C 1180 235, 1360 325, 1540 280" />
          <path d="M-100 620 C 220 550, 560 670, 920 590 C 1180 530, 1360 610, 1540 570" />
          <path d="M-80 670 C 240 600, 580 720, 950 635 C 1200 580, 1380 655, 1540 620" />
        </svg>
      </div>

      {/* ===================== DRIFTING CLOUDS & MIST ===================== */}
      <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
        <div ref={cloudWarmRef} className="absolute inset-0 will-change-[opacity]">
          <div
            className={`animate-cloud-slow absolute -left-[15%] top-[8%] h-[28vh] w-[130%] rounded-full blur-3xl will-change-transform ${
              isDark
                ? 'bg-[radial-gradient(ellipse_60%_50%_at_35%_50%,rgba(234,106,25,0.1)_0%,rgba(74,46,32,0.1)_48%,transparent_76%)]'
                : 'bg-[radial-gradient(ellipse_60%_50%_at_35%_50%,rgba(255,252,249,0.78)_0%,rgba(252,237,227,0.4)_48%,transparent_76%)]'
            }`}
          />
          <div
            className={`animate-cloud-reverse absolute -right-[15%] top-[28%] h-[30vh] w-[130%] rounded-full blur-3xl will-change-transform ${
              isDark
                ? 'bg-[radial-gradient(ellipse_55%_48%_at_62%_50%,rgba(210,84,18,0.09)_0%,rgba(34,24,20,0.12)_50%,transparent_78%)]'
                : 'bg-[radial-gradient(ellipse_55%_48%_at_62%_50%,rgba(255,250,245,0.72)_0%,rgba(250,224,200,0.34)_46%,transparent_78%)]'
            }`}
          />
        </div>

        <div ref={cloudCoolRef} style={{ opacity: 0 }} className="absolute inset-0 will-change-[opacity]">
          <div
            className={`animate-cloud-reverse absolute -left-[12%] top-[12%] h-[28vh] w-[126%] rounded-full blur-3xl will-change-transform ${
              isDark
                ? 'bg-[radial-gradient(ellipse_60%_48%_at_48%_50%,rgba(120,152,218,0.07)_0%,rgba(16,22,42,0.16)_52%,transparent_78%)]'
                : 'bg-[radial-gradient(ellipse_60%_48%_at_48%_50%,rgba(255,252,249,0.85)_0%,rgba(252,237,227,0.36)_48%,transparent_78%)]'
            }`}
          />
        </div>

        {!isDark && (
          <>
            <div
              ref={lightValleyMistRef}
              className="animate-cloud-slow absolute -left-[10%] bottom-[4%] h-[26vh] w-[122%] rounded-full bg-[radial-gradient(ellipse_70%_58%_at_50%_62%,rgba(255,248,242,0.84)_0%,rgba(252,237,227,0.44)_46%,transparent_80%)] blur-2xl will-change-[opacity,transform]"
            />
            <div
              ref={lightMistGoldRef}
              style={{ opacity: 0 }}
              className="animate-cloud-reverse absolute -left-[8%] bottom-[5%] h-[24vh] w-[118%] rounded-full bg-[radial-gradient(ellipse_68%_56%_at_34%_60%,rgba(252,226,196,0.74)_0%,rgba(246,204,162,0.3)_48%,transparent_80%)] blur-2xl will-change-[opacity,transform]"
            />
          </>
        )}
      </div>

      {/* ===================== STARS & ATMOSPHERIC MOTES ===================== */}
      <AtmosphereCanvas scrollProgressRef={scrollProgressRef} />

      {/* ===================== CONTINUOUS SAHYADRI MOUNTAIN HORIZON ===================== */}
      <div
        ref={mountainLayerRef}
        className="pointer-events-none absolute inset-x-0 bottom-[-2%] z-[2] h-[34vh] min-h-[200px] max-h-[410px] overflow-hidden will-change-transform lg:h-[40vh]"
      >
        <motion.div
          style={{ x: mountainMouseX, y: mountainMouseY }}
          className="h-full w-[104%] -ml-[2%] will-change-transform"
        >
          <div ref={mountainImgWrapRef} className="relative h-full w-full transition-[filter] duration-300">
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.div
                  key="env-mountains-dark"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <img
                    src={ABOUT_CONTENT.mountainsDarkSrc}
                    alt=""
                    className="mask-sahyadri-top h-full w-full select-none object-cover object-[center_bottom] opacity-88"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-transparent to-transparent" />
                </motion.div>
              ) : (
                <motion.div
                  key="env-mountains-light"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <img
                    src={ABOUT_CONTENT.mountainsLightSrc}
                    alt=""
                    className="mask-sahyadri-top h-full w-full select-none object-cover object-[center_bottom] opacity-90"
                    draggable={false}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-[#FFF8F2]/82 via-[#FCEDE3]/32 to-transparent" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
