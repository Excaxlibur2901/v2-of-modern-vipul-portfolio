import { useTheme } from '../../context/ThemeContext'

/**
 * Multi-layered soft atmospheric clouds & valley mist drifting slowly
 * across the Sahyadri ridges using GPU-only transform animations.
 */
export function CloudMistLayer() {
  const { isDark } = useTheme()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
    >
      {/* High distant cloud ribbon drifting across upper Sahyadri sky */}
      <div
        className={`animate-cloud-slow absolute -left-[15%] top-[8%] h-[28vh] w-[130%] rounded-full blur-3xl transition-colors duration-1000 will-change-transform ${
          isDark
            ? 'bg-[radial-gradient(ellipse_60%_50%_at_35%_50%,rgba(234,106,25,0.06)_0%,rgba(62,48,38,0.08)_45%,transparent_76%)]'
            : 'bg-[radial-gradient(ellipse_60%_50%_at_35%_50%,rgba(255,252,246,0.65)_0%,rgba(248,225,198,0.3)_48%,transparent_76%)]'
        }`}
      />

      {/* Mid-elevation drifting cloud veil hugging fort ridge */}
      <div
        className={`animate-cloud-reverse absolute -right-[15%] top-[30%] h-[32vh] w-[130%] rounded-full blur-3xl transition-colors duration-1000 will-change-transform ${
          isDark
            ? 'bg-[radial-gradient(ellipse_55%_48%_at_62%_50%,rgba(195,74,6,0.07)_0%,rgba(28,22,18,0.12)_50%,transparent_78%)]'
            : 'bg-[radial-gradient(ellipse_55%_48%_at_62%_50%,rgba(255,248,238,0.55)_0%,rgba(244,214,182,0.22)_46%,transparent_78%)]'
        }`}
      />

      {/* Low Sahyadri valley morning/twilight fog drifting slowly along bottom ridges */}
      <div
        className={`animate-cloud-slow absolute -left-[10%] bottom-[2%] h-[24vh] w-[122%] rounded-full blur-2xl transition-colors duration-1000 will-change-transform ${
          isDark
            ? 'bg-[radial-gradient(ellipse_70%_55%_at_55%_65%,rgba(234,106,25,0.09)_0%,rgba(20,16,13,0.14)_48%,transparent_80%)]'
            : 'bg-[radial-gradient(ellipse_70%_55%_at_55%_65%,rgba(255,249,240,0.46)_0%,rgba(246,200,152,0.18)_48%,transparent_80%)]'
        }`}
      />
    </div>
  )
}
