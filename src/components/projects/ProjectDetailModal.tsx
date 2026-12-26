import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, Check, ChevronLeft, ChevronRight, Github, X } from 'lucide-react'
import type { ProjectItem } from '../../data/projects'
import { ProjectPreviewVisual } from './ProjectPreviewVisual'

interface ProjectDetailModalProps {
  project: ProjectItem | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  hasMultiple: boolean
}

export function ProjectDetailModal({
  project,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasMultiple) onPrev()
      if (e.key === 'ArrowRight' && hasMultiple) onNext()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose, onPrev, onNext, hasMultiple])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={onClose}
            className="absolute inset-0 bg-[#14110e]/55 backdrop-blur-sm dark:bg-black/75"
          />

          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[20px] border border-[#e6d3be] bg-[#fbf7f2] shadow-2xl dark:border-[#c9b498]/26 dark:bg-[#13100e]"
          >
            {/* Header Visual */}
            <div className="relative h-[210px] w-full shrink-0 overflow-hidden sm:h-[245px]">
              <ProjectPreviewVisual project={project} />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#14110e]/65 text-white backdrop-blur-md transition-colors hover:bg-[#eb610e]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2
                    id="project-modal-title"
                    className="font-serif text-2xl font-bold italic text-[#14110e] dark:text-[#f4ede2] sm:text-3xl"
                  >
                    {project.title}
                  </h2>
                  {project.codeBadge && (
                    <span className="rounded-full border border-[#eb610e]/35 bg-[#eb610e]/12 px-2.5 py-0.5 font-mono text-xs font-medium text-[#9c3c05] dark:text-[#f4964c]">
                      {project.codeBadge}
                    </span>
                  )}
                </div>

                {project.recognition && (
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#eb610e]/30 bg-[#eb610e]/10 px-3 py-1 text-xs font-semibold text-[#c34a06] dark:text-[#f4964c]">
                    <Award className="h-3.5 w-3.5" />
                    <span>
                      {project.recognition.title} · {project.recognition.subtitle}
                    </span>
                  </div>
                )}
              </div>

              <p className="mt-3 text-[0.98rem] leading-[1.68] text-[#2e2924] dark:text-[#dfd5c7]">
                {project.detailOverview}
              </p>

              {/* Key Highlights */}
              <ul className="mt-5 space-y-2.5">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-[0.88rem] leading-relaxed text-[#433a31] dark:text-[#cfc4b5]"
                  >
                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#eb610e]/14 text-[#eb610e]">
                      <Check className="h-2.5 w-2.5" strokeWidth={2.6} />
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {/* Stack Tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#14110e]/12 bg-[#f5ede2] px-2.5 py-1 text-xs font-medium text-[#2e2924] dark:border-[#f4ede2]/15 dark:bg-[#1c1714] dark:text-[#dfd5c7]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Footer Actions + Prev/Next */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#14110e]/10 pt-5 dark:border-[#f4ede2]/10">
                <div className="inline-flex items-center gap-2 text-xs text-[#5c5349] dark:text-[#a99d8f]">
                  <Github className="h-4 w-4 text-[#eb610e]" />
                  <span>
                    {project.githubUrl
                      ? 'Repository available'
                      : 'Repository link can be connected in project data'}
                  </span>
                </div>

                {hasMultiple && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onPrev}
                      aria-label="Previous project"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#14110e]/16 text-[#14110e] transition-colors hover:border-[#eb610e] hover:text-[#eb610e] dark:border-[#f4ede2]/18 dark:text-[#f4ede2]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onNext}
                      aria-label="Next project"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#14110e]/16 text-[#14110e] transition-colors hover:border-[#eb610e] hover:text-[#eb610e] dark:border-[#f4ede2]/18 dark:text-[#f4ede2]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
