import { useTheme } from '../../context/ThemeContext'

/**
 * Shifting natural sunlight rays (Light Mode) and warm sunset horizon
 * ambient shadows (Dark Mode), subtly breathing over long filmic cycles.
 */
export function SunlitAtmosphere() {
  const { isDark, transitionPhase } = useTheme()
  const isTransitioning = transitionPhase !== 'idle'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Light Mode: Warm ivory sunlit canvas wash */}
      <div
        className={`absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_18%_28%,#fff9f2_0%,#fbf7f2_48%,#f8efe4_100%)] transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isDark ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Light Mode: Slow diagonal morning sunbeams */}
      <div
        className={`animate-sunbeam absolute -left-[12%] -top-[18%] h-[95vh] w-[75vw] origin-top-left bg-[linear-gradient(125deg,rgba(255,232,196,0.32)_0%,rgba(246,162,92,0.12)_35%,transparent_68%)] blur-2xl transition-opacity duration-1000 will-change-transform ${
          isDark ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Dark Mode: Subtle shifting sunset rim glow along lower horizon */}
      <div
        className={`animate-sunbeam absolute inset-x-[-10%] bottom-[-8%] h-[62vh] bg-[radial-gradient(64%_55%_at_72%_82%,rgba(234,106,25,0.18)_0%,rgba(184,68,9,0.08)_46%,transparent_72%)] blur-2xl transition-opacity duration-1000 will-change-transform ${
          isDark ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Gentle ambient horizon warmth modulated during Dawn/Dusk transitions */}
      <div
        className={`absolute inset-0 transition-opacity duration-900 ${
          isTransitioning
            ? 'opacity-100 bg-[radial-gradient(58%_48%_at_50%_74%,rgba(235,97,14,0.14)_0%,transparent_70%)]'
            : 'opacity-0'
        }`}
      />
    </div>
  )
}
