import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FileText, Loader2 } from 'lucide-react'
import { RESUME_DOWNLOAD_NAME, RESUME_PDF_PATH } from '../../data/resume'

const PdfResumeViewer = lazy(() =>
  import('./PdfResumeViewer').then((m) => ({ default: m.PdfResumeViewer })),
)

interface OriginDelta {
  x: number
  y: number
}

/**
 * Navbar Resume button with cinematic button-origin emerging PDF viewer:
 * - Desktop: Hover glows the button and expands a centered ~820px x 84vh
 *            multi-page PDF.js viewer directly from the button's screen origin;
 *            clicking the button directly downloads Vipul_Ahirrao_Resume.pdf.
 * - Mobile:  Tapping opens the full-screen multi-page PDF.js viewer.
 */
export function NavbarResumeButton() {
  const desktopBtnRef = useRef<HTMLAnchorElement | null>(null)
  const mobileBtnRef = useRef<HTMLButtonElement | null>(null)

  const [isOpen, setIsOpen] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isMobileMode, setIsMobileMode] = useState(false)
  const [originDelta, setOriginDelta] = useState<OriginDelta>({ x: 320, y: -340 })

  const openTimerRef = useRef<number | null>(null)
  const leaveTimerRef = useRef<number | null>(null)
  const insideViewerRef = useRef(false)

  const clearTimers = useCallback(() => {
    if (openTimerRef.current) {
      window.clearTimeout(openTimerRef.current)
      openTimerRef.current = null
    }
    if (leaveTimerRef.current) {
      window.clearTimeout(leaveTimerRef.current)
      leaveTimerRef.current = null
    }
  }, [])

  const computeOriginDelta = (el: HTMLElement | null): OriginDelta => {
    if (!el || typeof window === 'undefined') return { x: 300, y: -320 }
    const rect = el.getBoundingClientRect()
    const btnCenterX = rect.left + rect.width / 2
    const btnCenterY = rect.top + rect.height / 2
    const vpCenterX = window.innerWidth / 2
    const vpCenterY = window.innerHeight / 2
    return {
      x: Math.round(btnCenterX - vpCenterX),
      y: Math.round(btnCenterY - vpCenterY),
    }
  }

  const handleDesktopMouseEnter = () => {
    setIsHovered(true)
    clearTimers()
    openTimerRef.current = window.setTimeout(() => {
      setOriginDelta(computeOriginDelta(desktopBtnRef.current))
      setIsMobileMode(false)
      setIsOpen(true)
    }, 85)
  }

  const handleDesktopMouseLeave = () => {
    setIsHovered(false)
    if (openTimerRef.current) {
      window.clearTimeout(openTimerRef.current)
      openTimerRef.current = null
    }
    // Give the user generous time to glide cursor from button into the viewer
    leaveTimerRef.current = window.setTimeout(() => {
      if (!insideViewerRef.current) {
        setIsOpen(false)
      }
    }, 420)
  }

  const handleViewerMouseEnter = () => {
    insideViewerRef.current = true
    if (leaveTimerRef.current) {
      window.clearTimeout(leaveTimerRef.current)
      leaveTimerRef.current = null
    }
  }

  const closeViewer = useCallback(() => {
    clearTimers()
    insideViewerRef.current = false
    setIsHovered(false)
    setIsOpen(false)
  }, [clearTimers])

  const handleMobileTap = () => {
    clearTimers()
    setOriginDelta(computeOriginDelta(mobileBtnRef.current))
    setIsMobileMode(true)
    setIsOpen(true)
  }

  useEffect(() => {
    return clearTimers
  }, [clearTimers])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeViewer()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, closeViewer])

  return (
    <>
      {/* Desktop Button (Hover -> Emerge Large Viewer; Click -> Direct Download) */}
      <div
        className="relative hidden md:block"
        onMouseEnter={handleDesktopMouseEnter}
        onMouseLeave={handleDesktopMouseLeave}
      >
        <a
          ref={desktopBtnRef}
          href={RESUME_PDF_PATH}
          download={RESUME_DOWNLOAD_NAME}
          className={`group relative inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.84rem] font-semibold transition-all duration-300 ${
            isHovered || isOpen
              ? 'border-[#eb610e] bg-[#eb610e] text-white shadow-[0_0_24px_rgba(235,97,14,0.65)]'
              : 'border-[#eb610e]/55 bg-[#eb610e]/10 text-[#c34a06] hover:bg-[#eb610e] hover:text-white dark:border-[#ea6a19]/55 dark:bg-[#ea6a19]/12 dark:text-[#f4964c] dark:hover:bg-[#ea6a19] dark:hover:text-[#0c0b0a]'
          }`}
        >
          {/* Subtle animated saffron aura ring on hover/open */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -inset-1 rounded-full border border-[#eb610e]/50 transition-all duration-400 ${
              isHovered || isOpen ? 'scale-105 opacity-100' : 'scale-95 opacity-0'
            }`}
          />
          <FileText className="h-3.5 w-3.5 shrink-0" strokeWidth={2.1} />
          <span>Resume</span>
        </a>
      </div>

      {/* Mobile Tap Button -> Full-Screen Document Viewer */}
      <button
        ref={mobileBtnRef}
        type="button"
        onClick={handleMobileTap}
        aria-label="Open resume document viewer"
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#eb610e]/50 bg-[#eb610e]/10 px-3 text-[0.76rem] font-semibold text-[#c34a06] transition-colors hover:bg-[#eb610e] hover:text-white dark:border-[#ea6a19]/50 dark:bg-[#ea6a19]/12 dark:text-[#f4964c] md:hidden"
      >
        <FileText className="h-3.5 w-3.5" />
        <span>Resume</span>
      </button>

      {/* Portaled Emerging Large PDF Viewer */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label="Resume viewer"
                className="fixed inset-0 z-[95] flex items-center justify-center p-0 md:p-6"
              >
                {/* Translucent dark backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.32, ease: 'easeOut' }}
                  onClick={closeViewer}
                  className="absolute inset-0 bg-[#0c0907]/68 backdrop-blur-sm"
                />

                {/* Viewer emerging physically from the Resume button's screen origin */}
                <motion.div
                  onMouseEnter={handleViewerMouseEnter}
                  initial={
                    isMobileMode
                      ? { opacity: 0, y: 24, scale: 0.96 }
                      : {
                          x: originDelta.x,
                          y: originDelta.y,
                          scale: 0.14,
                          opacity: 0.35,
                          borderRadius: '999px',
                        }
                  }
                  animate={{
                    x: 0,
                    y: 0,
                    scale: 1,
                    opacity: 1,
                    borderRadius: isMobileMode ? '0px' : '20px',
                  }}
                  exit={
                    isMobileMode
                      ? { opacity: 0, y: 24, scale: 0.96 }
                      : {
                          x: originDelta.x,
                          y: originDelta.y,
                          scale: 0.14,
                          opacity: 0,
                          borderRadius: '999px',
                        }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 265,
                    damping: 28,
                    mass: 0.85,
                  }}
                  className={`relative z-10 overflow-hidden border border-[#e6d3be] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)] dark:border-[#ea6a19]/35 ${
                    isMobileMode
                      ? 'h-full w-full'
                      : 'h-[84vh] w-[min(820px,92vw)]'
                  }`}
                >
                  <Suspense
                    fallback={
                      <div className="flex h-full w-full items-center justify-center bg-[#fbf7f2] text-[#2e2924] dark:bg-[#13100e] dark:text-[#dfd5c7]">
                        <div className="inline-flex items-center gap-2.5 text-sm font-medium">
                          <Loader2 className="h-4 w-4 animate-spin text-[#eb610e]" />
                          <span>Loading resume viewer...</span>
                        </div>
                      </div>
                    }
                  >
                    <PdfResumeViewer onClose={closeViewer} />
                  </Suspense>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  )
}
