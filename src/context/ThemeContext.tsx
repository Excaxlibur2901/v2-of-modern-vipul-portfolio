import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

export type ThemeMode = 'light' | 'dark'
export type SkyTransitionPhase = 'idle' | 'dusk' | 'dawn'

const STORAGE_KEY = 'vipul-portfolio-theme'

interface ThemeContextValue {
  theme: ThemeMode
  isDark: boolean
  transitionPhase: SkyTransitionPhase
  toggleTheme: () => void
  setTheme: (mode: ThemeMode) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // Ignore storage access errors
  }
  return 'light'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme)
  const [transitionPhase, setTransitionPhase] = useState<SkyTransitionPhase>('idle')
  const timersRef = useRef<number[]>([])

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id)
    }
    timersRef.current = []
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const isDark = theme === 'dark'

    root.classList.toggle('dark', isDark)
    root.style.colorScheme = isDark ? 'dark' : 'light'

    const themeMeta = document.querySelector('meta[name="theme-color"]')
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#0c0b0a' : '#FFF8F2')
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Ignore storage access errors
    }
  }, [theme])

  useEffect(() => clearTimers, [clearTimers])

  const triggerThemeChange = useCallback(
    (nextTheme: ThemeMode) => {
      if (nextTheme === theme) return

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (prefersReducedMotion) {
        clearTimers()
        setTransitionPhase('idle')
        setThemeState(nextTheme)
        return
      }

      clearTimers()
      const phase: SkyTransitionPhase = nextTheme === 'dark' ? 'dusk' : 'dawn'
      setTransitionPhase(phase)

      // Flip the theme mid-horizon-bloom so illustrations & typography crossfade
      // naturally through the warm Sahyadri sunset/sunrise veil.
      const switchTimer = window.setTimeout(() => {
        setThemeState(nextTheme)
      }, 340)

      const settleTimer = window.setTimeout(() => {
        setTransitionPhase('idle')
      }, 1450)

      timersRef.current = [switchTimer, settleTimer]
    },
    [theme, clearTimers],
  )

  const toggleTheme = useCallback(() => {
    triggerThemeChange(theme === 'light' ? 'dark' : 'light')
  }, [theme, triggerThemeChange])

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: theme === 'dark',
        transitionPhase,
        toggleTheme,
        setTheme: triggerThemeChange,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used inside a ThemeProvider')
  }
  return ctx
}
