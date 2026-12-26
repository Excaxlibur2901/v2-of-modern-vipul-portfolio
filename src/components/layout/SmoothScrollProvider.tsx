import type { ReactNode } from 'react'
import { ScrollProvider, useScrollController } from '../../context/ScrollContext'

export function useSmoothScroll() {
  const { lenis } = useScrollController()
  return { lenis }
}

interface SmoothScrollProviderProps {
  children: ReactNode
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  return <ScrollProvider>{children}</ScrollProvider>
}
