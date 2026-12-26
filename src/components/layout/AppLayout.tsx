import type { ReactNode } from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { SahyadriSkyTransition } from '../ui/SahyadriSkyTransition'
import { ContinuousSahyadriEnvironment } from '../environment/ContinuousSahyadriEnvironment'
import { MiniVipul } from '../MiniVipul/MiniVipul'

interface AppLayoutProps {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip text-[#171717] transition-colors duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] dark:text-[#f4ede2]">
      {/* Fixed continuous Day-to-Night Sahyadri environment */}
      <ContinuousSahyadriEnvironment />

      {/* Delicate archival paper / film grain veil */}
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none fixed inset-0 z-50 opacity-[0.032] dark:opacity-[0.042]"
      />
      <SahyadriSkyTransition />
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#eb610e] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="relative z-10 min-h-screen">
        {children}
      </main>
      <MiniVipul />
      <Footer />
    </div>
  )
}
