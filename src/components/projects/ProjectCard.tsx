import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { ProjectItem } from '../../data/projects'
import { ProjectPreviewVisual } from './ProjectPreviewVisual'

interface ProjectCardProps {
  project: ProjectItem
  index: number
  isHighlighted?: boolean
  onSelect: (project: ProjectItem) => void
}

export function ProjectCard({
  project,
  index,
  isHighlighted = false,
  onSelect,
}: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.42, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      onClick={() => onSelect(project)}
      className={`group flex h-full cursor-pointer flex-col overflow-hidden rounded-[15px] border bg-[#FFFCF9]/94 p-3 backdrop-blur-md transition-all duration-300 dark:bg-[#14110f]/86 ${
        isHighlighted
          ? 'border-[#F36B21]/75 shadow-[0_16px_38px_-16px_rgba(243,107,33,0.3)] dark:border-[#ea6a19]/75'
          : 'border-[#F2D8C7] shadow-[0_12px_30px_-20px_rgba(148,78,28,0.2)] hover:border-[#F36B21]/55 hover:shadow-[0_18px_36px_-18px_rgba(243,107,33,0.26)] dark:border-[#c9b498]/22 dark:shadow-none dark:hover:border-[#ea6a19]/60'
      }`}
    >
      {/* Thumbnail */}
      <div className="relative h-[132px] w-full overflow-hidden rounded-[10px]">
        <ProjectPreviewVisual project={project} />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between px-1 pb-1 pt-3.5">
        <div>
          <h3 className="font-sans text-[1.12rem] font-bold tracking-[-0.015em] text-[#171717] transition-colors duration-300 group-hover:text-[#F36B21] dark:text-[#f4ede2]">
            {project.title}
          </h3>
          <p className="mt-1.5 text-[0.82rem] leading-[1.52] text-[#625B55] dark:text-[#bfb4a5]">
            {project.summary}
          </p>
        </div>

        {/* Chips + Saffron Arrow */}
        <div className="mt-4 flex items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[#14110e]/12 bg-[#fbf7f2] px-2 py-0.5 text-[0.7rem] font-medium text-[#3d352d] dark:border-[#f4ede2]/15 dark:bg-[#1c1714] dark:text-[#d8cebf]"
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            aria-label={`Inspect ${project.title} details`}
            onClick={(e) => {
              e.stopPropagation()
              onSelect(project)
            }}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#eb610e]/45 text-[#eb610e] transition-all duration-300 group-hover:bg-[#eb610e] group-hover:text-white"
          >
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  )
}
