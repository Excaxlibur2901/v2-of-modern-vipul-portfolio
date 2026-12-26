import { motion } from 'framer-motion'
import { BrainCircuit, Code2, Cpu, FlaskConical, LayoutGrid, Trophy } from 'lucide-react'
import { PROJECT_FILTERS, type FilterTab, type ProjectCategory } from '../../data/projects'

function renderFilterIcon(icon: FilterTab['icon'], active: boolean) {
  const cls = `h-3.5 w-3.5 shrink-0 transition-colors duration-200 ${
    active ? 'text-white' : 'text-[#5c5349] group-hover:text-[#eb610e] dark:text-[#b8ae9f]'
  }`
  switch (icon) {
    case 'all':
      return <LayoutGrid className={cls} />
    case 'ai-ml':
      return <BrainCircuit className={cls} />
    case 'web':
      return <Code2 className={cls} />
    case 'systems':
      return <Cpu className={cls} />
    case 'research':
      return <FlaskConical className={cls} />
    case 'hackathon':
      return <Trophy className={cls} />
  }
}

interface ProjectFilterBarProps {
  activeCategory: ProjectCategory
  onChange: (category: ProjectCategory) => void
}

export function ProjectFilterBar({ activeCategory, onChange }: ProjectFilterBarProps) {
  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap items-center gap-2.5 sm:gap-3"
    >
      {PROJECT_FILTERS.map((tab) => {
        const isActive = activeCategory === tab.id
        return (
          <button
            key={tab.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(tab.id)}
            className={`group relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[0.82rem] font-medium transition-colors duration-250 sm:text-[0.85rem] ${
              isActive
                ? 'border-[#eb610e] text-white'
                : 'border-[#14110e]/12 bg-[#fdfaf5]/85 text-[#2e2924] shadow-[0_4px_14px_-8px_rgba(20,17,14,0.16)] hover:border-[#eb610e]/45 hover:bg-[#fffdf9] dark:border-[#f4ede2]/16 dark:bg-[#15120f]/80 dark:text-[#e7ddd0] dark:shadow-none dark:hover:border-[#ea6a19]/55'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="projects-filter-pill"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#eb610e] shadow-[0_8px_20px_-8px_rgba(235,97,14,0.65)]"
              />
            )}
            <span className="relative z-[1] flex items-center gap-2">
              {tab.id !== 'all' && renderFilterIcon(tab.icon, isActive)}
              <span>{tab.label}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
