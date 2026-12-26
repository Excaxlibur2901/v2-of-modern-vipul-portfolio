import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { motion } from 'framer-motion'
import * as pdfjsLib from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Loader2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { RESUME_DOWNLOAD_NAME, RESUME_PDF_PATH, triggerResumeDownload } from '../../data/resume'

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl

interface PdfPageCanvasProps {
  pdfDoc: PDFDocumentProxy
  pageNumber: number
  containerWidth: number
  zoom: number
  scrollRootRef: RefObject<HTMLDivElement | null>
  onVisible: (pageNumber: number) => void
  registerPageRef: (pageNumber: number, el: HTMLDivElement | null) => void
}

function PdfPageCanvas({
  pdfDoc,
  pageNumber,
  containerWidth,
  zoom,
  scrollRootRef,
  onVisible,
  registerPageRef,
}: PdfPageCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [shouldRender, setShouldRender] = useState(pageNumber === 1)
  const [rendered, setRendered] = useState(false)
  const [pageRatio, setPageRatio] = useState(1.414) // A4 default aspect ratio until measured

  // Lazy-load pages as they approach viewport + track active page indicator
  useEffect(() => {
    const el = wrapperRef.current
    const root = scrollRootRef.current
    if (!el || !root) return

    const loadObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldRender(true)
          }
        }
      },
      { root, rootMargin: '320px 0px' },
    )

    const activeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            onVisible(pageNumber)
          }
        }
      },
      { root, threshold: [0.45, 0.7] },
    )

    loadObserver.observe(el)
    activeObserver.observe(el)

    return () => {
      loadObserver.disconnect()
      activeObserver.disconnect()
    }
  }, [pageNumber, scrollRootRef, onVisible])

  useEffect(() => {
    if (!shouldRender || containerWidth <= 0) return

    let cancelled = false
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null

    const renderPage = async () => {
      try {
        const page = await pdfDoc.getPage(pageNumber)
        if (cancelled) return

        const baseViewport = page.getViewport({ scale: 1 })
        setPageRatio(baseViewport.height / baseViewport.width)

        const targetCssWidth = Math.max(260, (containerWidth - 36) * zoom)
        const scale = targetCssWidth / baseViewport.width
        const viewport = page.getViewport({ scale })

        const canvas = canvasRef.current
        if (!canvas || cancelled) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        canvas.width = Math.floor(viewport.width * dpr)
        canvas.height = Math.floor(viewport.height * dpr)
        canvas.style.width = `${Math.floor(viewport.width)}px`
        canvas.style.height = `${Math.floor(viewport.height)}px`

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.clearRect(0, 0, viewport.width, viewport.height)

        renderTask = page.render({
          canvasContext: ctx,
          viewport,
          canvas,
        })
        await renderTask.promise

        if (!cancelled) {
          setRendered(true)
        }
      } catch (err) {
        if (
          err &&
          typeof err === 'object' &&
          'name' in err &&
          err.name === 'RenderingCancelledException'
        ) {
          return
        }
      }
    }

    renderPage()

    return () => {
      cancelled = true
      if (renderTask) {
        try {
          renderTask.cancel()
        } catch {
          // Ignore cancellation errors
        }
      }
    }
  }, [pdfDoc, pageNumber, containerWidth, zoom, shouldRender])

  const targetCssWidth = Math.max(260, (containerWidth - 36) * zoom)
  const minHeight = Math.floor(targetCssWidth * pageRatio)

  return (
    <div
      ref={(node) => {
        wrapperRef.current = node
        registerPageRef(pageNumber, node)
      }}
      data-pdf-page={pageNumber}
      style={{
        width: `${Math.floor(targetCssWidth)}px`,
        minHeight: rendered ? undefined : `${minHeight}px`,
      }}
      className="relative mx-auto overflow-hidden rounded-xl border border-[#14110e]/10 bg-white shadow-[0_14px_34px_-16px_rgba(20,17,14,0.28)] dark:border-white/10"
    >
      {!rendered && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#faf6f0] p-6"
        >
          <div className="h-3 w-1/3 animate-pulse rounded-full bg-[#e6d6c3]" />
          <div className="h-2.5 w-2/3 animate-pulse rounded-full bg-[#eee2d3]" />
          <div className="h-2.5 w-1/2 animate-pulse rounded-full bg-[#eee2d3]" />
        </div>
      )}

      <motion.canvas
        ref={canvasRef}
        initial={false}
        animate={{ opacity: rendered ? 1 : 0, scale: rendered ? 1 : 0.985 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="block max-w-none"
      />
    </div>
  )
}

interface PdfResumeViewerProps {
  onClose: () => void
}

export function PdfResumeViewer({ onClose }: PdfResumeViewerProps) {
  const scrollRootRef = useRef<HTMLDivElement | null>(null)
  const pageRefs = useRef<Map<number, HTMLDivElement>>(new Map())

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null)
  const [numPages, setNumPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [zoom, setZoom] = useState(1)
  const [containerWidth, setContainerWidth] = useState(740)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [retryToken, setRetryToken] = useState(0)

  // Track responsive container width for fit-to-width rendering
  useEffect(() => {
    const el = scrollRootRef.current
    if (!el) return
    const updateWidth = () => {
      if (el.clientWidth > 0) {
        setContainerWidth(el.clientWidth)
      }
    }
    updateWidth()
    const ro = new ResizeObserver(updateWidth)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Load actual PDF document & clean up worker resources on unmount
  useEffect(() => {
    let cancelled = false
    let loadedDoc: PDFDocumentProxy | null = null
    setStatus('loading')

    const loadingTask = pdfjsLib.getDocument({ url: RESUME_PDF_PATH })

    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          doc.cleanup()
          return
        }
        loadedDoc = doc
        setPdfDoc(doc)
        setNumPages(doc.numPages)
        setCurrentPage(1)
        setStatus('ready')
      })
      .catch(() => {
        if (!cancelled) {
          setStatus('error')
        }
      })

    return () => {
      cancelled = true
      loadingTask.destroy()
      if (loadedDoc) {
        loadedDoc.cleanup()
      }
    }
  }, [retryToken])

  const registerPageRef = useCallback((pageNum: number, el: HTMLDivElement | null) => {
    if (el) pageRefs.current.set(pageNum, el)
    else pageRefs.current.delete(pageNum)
  }, [])

  const scrollToPage = (targetPage: number) => {
    const clamped = Math.max(1, Math.min(numPages, targetPage))
    const targetEl = pageRefs.current.get(clamped)
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setCurrentPage(clamped)
    }
  }

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#fbf7f2] text-[#14110e] dark:bg-[#13100e] dark:text-[#f4ede2]">
      {/* Minimal, Elegant Viewer Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#14110e]/10 bg-[#f6efe5]/95 px-4 py-2.5 backdrop-blur-md dark:border-[#f4ede2]/10 dark:bg-[#181310]/95 sm:px-5">
        {/* Left: Title + Page Navigation */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#eb610e]/12 text-[#eb610e]">
              <FileText className="h-3.5 w-3.5" />
            </span>
            <span className="hidden font-mono text-[0.74rem] font-medium text-[#2e2924] dark:text-[#dfd5c7] sm:inline">
              {RESUME_DOWNLOAD_NAME}
            </span>
          </div>

          {numPages > 0 && (
            <div className="flex items-center gap-1 rounded-full border border-[#14110e]/12 bg-[#fbf7f2] px-2 py-0.5 text-[0.74rem] dark:border-[#f4ede2]/15 dark:bg-[#120f0d]">
              <button
                type="button"
                onClick={() => scrollToPage(currentPage - 1)}
                disabled={currentPage <= 1}
                aria-label="Previous page"
                className="cursor-pointer rounded-full p-1 text-[#433a31] transition-colors hover:text-[#eb610e] disabled:cursor-not-allowed disabled:opacity-35 dark:text-[#cfc4b5]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <span className="px-1.5 font-mono text-[0.72rem] font-medium tabular-nums">
                {currentPage} / {numPages}
              </span>
              <button
                type="button"
                onClick={() => scrollToPage(currentPage + 1)}
                disabled={currentPage >= numPages}
                aria-label="Next page"
                className="cursor-pointer rounded-full p-1 text-[#433a31] transition-colors hover:text-[#eb610e] disabled:cursor-not-allowed disabled:opacity-35 dark:text-[#cfc4b5]"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Right: Zoom Controls + Download + Close */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="flex items-center gap-0.5 rounded-full border border-[#14110e]/12 bg-[#fbf7f2] px-1.5 py-0.5 dark:border-[#f4ede2]/15 dark:bg-[#120f0d]">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
              disabled={zoom <= 0.75}
              aria-label="Zoom out"
              className="cursor-pointer rounded-full p-1 text-[#433a31] transition-colors hover:text-[#eb610e] disabled:opacity-35 dark:text-[#cfc4b5]"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[40px] text-center font-mono text-[0.7rem] tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.65, Number((z + 0.15).toFixed(2))))}
              disabled={zoom >= 1.65}
              aria-label="Zoom in"
              className="cursor-pointer rounded-full p-1 text-[#433a31] transition-colors hover:text-[#eb610e] disabled:opacity-35 dark:text-[#cfc4b5]"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={triggerResumeDownload}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#eb610e] px-3.5 py-1.5 text-[0.76rem] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(235,97,14,0.75)] transition-colors hover:bg-[#d85407]"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Download</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume viewer"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#14110e]/15 bg-[#fbf7f2] text-[#14110e] transition-colors hover:border-[#eb610e] hover:text-[#eb610e] dark:border-[#f4ede2]/15 dark:bg-[#1a1512] dark:text-[#f4ede2]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Multi-Page PDF Viewport */}
      <div
        ref={scrollRootRef}
        data-lenis-prevent
        className="relative flex-1 overflow-auto bg-[#efe7db]/70 px-3 py-5 dark:bg-[#0b0908] sm:px-6 sm:py-6"
      >
        {status === 'loading' && (
          <div className="mx-auto flex max-w-[680px] flex-col items-center py-6">
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#eb610e]/30 bg-[#fbf7f2] px-4 py-2 text-[0.82rem] font-medium text-[#2e2924] shadow-xs dark:bg-[#16120f] dark:text-[#dfd5c7]">
              <Loader2 className="h-4 w-4 animate-spin text-[#eb610e]" />
              <span>Preparing your resume...</span>
            </div>

            {/* Animated Document Skeleton */}
            <div className="w-full rounded-xl border border-[#14110e]/10 bg-white p-8 shadow-lg dark:border-white/10 dark:bg-[#181411]">
              <div className="mx-auto h-6 w-44 animate-pulse rounded-md bg-[#e8d9c7] dark:bg-white/10" />
              <div className="mx-auto mt-3 h-3 w-3/4 animate-pulse rounded-full bg-[#f1e6d8] dark:bg-white/5" />
              <div className="mt-8 space-y-3">
                <div className="h-3.5 w-28 animate-pulse rounded-full bg-[#eb610e]/25" />
                <div className="h-2.5 w-full animate-pulse rounded-full bg-[#f1e6d8] dark:bg-white/5" />
                <div className="h-2.5 w-11/12 animate-pulse rounded-full bg-[#f1e6d8] dark:bg-white/5" />
                <div className="h-2.5 w-4/5 animate-pulse rounded-full bg-[#f1e6d8] dark:bg-white/5" />
              </div>
              <div className="mt-8 space-y-3">
                <div className="h-3.5 w-32 animate-pulse rounded-full bg-[#eb610e]/25" />
                <div className="h-2.5 w-full animate-pulse rounded-full bg-[#f1e6d8] dark:bg-white/5" />
                <div className="h-2.5 w-5/6 animate-pulse rounded-full bg-[#f1e6d8] dark:bg-white/5" />
                <div className="h-2.5 w-9/12 animate-pulse rounded-full bg-[#f1e6d8] dark:bg-white/5" />
              </div>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-red-500/25 bg-[#fbf7f2] p-8 text-center shadow-lg dark:bg-[#16120f]">
            <AlertCircle className="h-9 w-9 text-[#eb610e]" />
            <h3 className="mt-3 font-serif text-xl font-bold italic text-[#14110e] dark:text-[#f4ede2]">
              Unable to render preview
            </h3>
            <p className="mt-1.5 text-[0.86rem] text-[#5c5349] dark:text-[#b8ae9f]">
              Please retry loading the PDF preview or download the document directly.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setRetryToken((t) => t + 1)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#eb610e]/50 px-4 py-2 text-[0.82rem] font-semibold text-[#c34a06] hover:bg-[#eb610e]/10 dark:text-[#f4964c]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retry</span>
              </button>
              <button
                type="button"
                onClick={triggerResumeDownload}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#eb610e] px-4 py-2 text-[0.82rem] font-semibold text-white hover:bg-[#d85407]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        )}

        {status === 'ready' && pdfDoc && (
          <div className="flex flex-col items-center gap-5">
            {Array.from({ length: numPages }, (_, i) => i + 1).map((pageNum) => (
              <PdfPageCanvas
                key={pageNum}
                pdfDoc={pdfDoc}
                pageNumber={pageNum}
                containerWidth={containerWidth}
                zoom={zoom}
                scrollRootRef={scrollRootRef}
                onVisible={setCurrentPage}
                registerPageRef={registerPageRef}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
