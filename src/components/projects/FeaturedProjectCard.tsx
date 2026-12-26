import { motion } from 'framer-motion'
import { ArrowUpRight, Award, Github, Sparkles } from 'lucide-react'
import type { ProjectItem } from '../../data/projects'
import { ProjectPreviewVisual } from './ProjectPreviewVisual'

interface FeaturedProjectCardProps {
  project: ProjectItem
  onSelect: (project: ProjectItem) => void
}

export function FeaturedProjectCard({ project, onSelect }: FeaturedProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-[18px] border border-[#F2D8C7] bg-[#FFFCF9]/94 p-4 shadow-[0_18px_46px_-22px_rgba(148,78,28,0.22)] backdrop-blur-md transition-colors duration-400 hover:border-[#F36B21]/55 dark:border-[#c9b498]/24 dark:bg-[#14110f]/86 dark:shadow-[0_24px_56px_-28px_rgba(0,0,0,0.85)] sm:p-5 lg:grid lg:grid-cols-[1.06fr_1fr] lg:items-center lg:gap-8 lg:p-6"
    >
      {/* Left Interactive Visual Preview */}
      <div
        onClick={() => onSelect(project)}
        className="relative h-[220px] cursor-pointer overflow-hidden rounded-[12px] sm:h-[260px] lg:h-[275px]"
      >
        <ProjectPreviewVisual project={project} />
      </div>

      {/* Right Project Narrative & Actions */}
      <div className="relative mt-5 flex flex-col justify-between lg:mt-0 lg:py-1">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#5c5349] dark:text-[#b8ae9f]">
              <Sparkles className="h-3.5 w-3.5 text-[#eb610e]" />
              <span>FEATURED PROJECT</span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3">
              <h3 className="font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-bold italic leading-none tracking-[-0.025em] text-[#14110e] dark:text-[#f4ede2]">
                <span className="text-[#14110e] dark:text-[#f4ede2]">Vel</span>
                <span className="text-[#eb610e]">quix</span>
              </h3>
              {project.codeBadge && (
                <span className="rounded-full border border-[#eb610e]/35 bg-[#eb610e]/12 px-3 py-0.5 font-mono text-[0.7rem] font-medium tracking-wider text-[#9c3c05] dark:text-[#f4964c]">
                  {project.codeBadge}
                </span>
              )}
            </div>
          </div>

          {/* Recognition Laurel Crest */}
          {project.recognition && (
            <div className="hidden shrink-0 items-center gap-2 rounded-xl border border-[#eb610e]/25 bg-[#faf2e6]/90 px-3 py-2 text-center dark:border-[#ea6a19]/30 dark:bg-[#1c1612] sm:flex">
              <Award className="h-5 w-5 text-[#eb610e]" />
              <div className="text-left leading-tight">
                <div className="text-[0.76rem] font-bold text-[#14110e] dark:text-[#f4ede2]">
                  {project.recognition.title}
                </div>
                <div className="text-[0.65rem] font-medium text-[#5c5349] dark:text-[#b8ae9f]">
                  {project.recognition.subtitle}
                </div>
              </div>
            </div>
          )}
        </div>

        <p className="mt-3 max-w-[44ch] text-[0.98rem] leading-[1.6] text-[#2e2924] dark:text-[#e3d9cb] sm:text-[1.03rem]">
          {project.summary}
        </p>

        {/* Tech Stack Chips */}
        <ul className="mt-4 flex flex-wrap items-center gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-[#14110e]/12 bg-[#fbf7f2] px-2.5 py-1 text-[0.74rem] font-medium text-[#2e2924] dark:border-[#f4ede2]/15 dark:bg-[#1c1714] dark:text-[#dfd5c7]"
            >
              {tag}
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#eb610e] px-5 py-2.5 text-[0.84rem] font-semibold text-white shadow-[0_10px_22px_-10px_rgba(235,97,14,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d85407]"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#14110e]/18 bg-[#fffdf9] px-5 py-2.5 text-[0.84rem] font-semibold text-[#14110e] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#eb610e]/55 hover:text-[#eb610e] dark:border-[#f4ede2]/20 dark:bg-[#1a1512] dark:text-[#f4ede2] dark:hover:border-[#ea6a19]/60"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </button>
        </div>
      </div>
    </motion.article>
  )
}
