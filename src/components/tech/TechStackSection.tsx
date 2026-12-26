import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Atom, Code2, Database, Wrench } from 'lucide-react'
import {
  TECH_CATEGORIES,
  type TechCategory,
  type TechItem,
} from '../../data/techInterests'
import { TechIconBadge } from './TechIconBadge'

function renderCategoryIcon(icon: TechCategory['icon']) {
  const cls = 'h-4 w-4 text-[#eb610e]'
  switch (icon) {
    case 'code':
      return <Code2 className={cls} strokeWidth={2} />
    case 'atom':
      return <Atom className={cls} strokeWidth={2} />
    case 'database':
      return <Database className={cls} strokeWidth={2} />
    case 'wrench':
      return <Wrench className={cls} strokeWidth={2} />
  }
}

export function TechStackSection() {
  const [hoveredTech, setHoveredTech] = useState<TechItem | null>(null)
  const [activeCategory, setActiveCategory] = useState<TechCategory['id'] | 'all'>('all')

  const visibleCategories =
    activeCategory === 'all'
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((c) => c.id === activeCategory)

  return (
    <section aria-labelledby="tech-stack-heading">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <Code2 className="h-5 w-5 text-[#eb610e]" strokeWidth={2.2} />
            <h3
              id="tech-stack-heading"
              className="font-serif text-[1.55rem] font-semibold italic leading-tight text-[#14110e] dark:text-[#f4ede2] sm:text-[1.75rem]"
            >
              Tech Stack
            </h3>
          </div>
          <p className="mt-1 text-[0.86rem] text-[#5c5349] dark:text-[#b8ae9f]">
            Technologies I work with to build, deploy and scale real-world solutions.
          </p>
        </div>
      </div>

      {/* Category Filter Pills + Live Hover Readout */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter tech stack categories">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`cursor-pointer rounded-full border px-3 py-1 text-[0.72rem] font-semibold transition-colors ${
              activeCategory === 'all'
                ? 'border-[#eb610e] bg-[#eb610e] text-white'
                : 'border-[#14110e]/12 bg-[#fdfaf5]/80 text-[#433a31] hover:border-[#eb610e]/45 dark:border-[#f4ede2]/15 dark:bg-[#16120f]/80 dark:text-[#cfc4b5]'
            }`}
          >
            All
          </button>
          {TECH_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() =>
                setActiveCategory((curr) => (curr === cat.id ? 'all' : cat.id))
              }
              className={`cursor-pointer rounded-full border px-3 py-1 text-[0.72rem] font-semibold transition-colors ${
                activeCategory === cat.id
                  ? 'border-[#eb610e] bg-[#eb610e] text-white'
                  : 'border-[#14110e]/12 bg-[#fdfaf5]/80 text-[#433a31] hover:border-[#eb610e]/45 dark:border-[#f4ede2]/15 dark:bg-[#16120f]/80 dark:text-[#cfc4b5]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <span
          aria-live="polite"
          className={`text-[0.76rem] font-medium italic text-[#eb610e] transition-opacity duration-200 ${
            hoveredTech ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {hoveredTech ? `${hoveredTech.name} — ${hoveredTech.note}` : ''}
        </span>
      </div>

      {/* Category Rows */}
      <motion.div layout className="mt-4 flex flex-col gap-3.5">
        <AnimatePresence mode="popLayout">
          {visibleCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="rounded-[14px] border border-[#F2D8C7] bg-[#FFFCF9]/94 px-4 py-3.5 shadow-[0_10px_28px_-20px_rgba(148,78,28,0.18)] backdrop-blur-md transition-colors duration-300 hover:border-[#F36B21]/50 dark:border-[#ea6a19]/42 dark:bg-[#17120e]/80 dark:shadow-[0_10px_30px_-20px_rgba(234,106,25,0.22)] dark:hover:border-[#ea6a19]/75 sm:grid sm:grid-cols-[148px_1fr] sm:items-center sm:gap-4 sm:px-5"
            >
              <div className="mb-3 flex items-center gap-2.5 sm:mb-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eb610e]/10">
                  {renderCategoryIcon(cat.icon)}
                </span>
                <span className="text-[0.84rem] font-bold leading-snug text-[#14110e] dark:text-[#f4ede2]">
                  {cat.title}
                </span>
              </div>

              <ul className="flex flex-wrap items-center gap-x-3 gap-y-3 sm:gap-x-3.5">
                {cat.items.map((tech, techIdx) => (
                  <motion.li
                    key={tech.id}
                    initial={{ opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.28,
                      delay: 0.03 + techIdx * 0.03,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredTech(tech)}
                      onMouseLeave={() => setHoveredTech(null)}
                      onFocus={() => setHoveredTech(tech)}
                      onBlur={() => setHoveredTech(null)}
                      className="group/tech flex cursor-pointer flex-col items-center gap-1.5 rounded-lg p-1 text-center transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-1 focus-visible:outline-[#eb610e]"
                    >
                      <TechIconBadge id={tech.id} />
                      <span className="text-[0.72rem] font-medium text-[#3d352d] transition-colors group-hover/tech:text-[#eb610e] dark:text-[#d8cebf]">
                        {tech.name}
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
