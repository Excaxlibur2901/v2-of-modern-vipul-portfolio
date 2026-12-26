import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  PROJECTS_DATA,
  PROJECTS_HEADER,
  type ProjectCategory,
  type ProjectItem,
} from '../../data/projects'
import { SectionEyebrow } from '../about/SectionEyebrow'
import { ProjectFilterBar } from '../projects/ProjectFilterBar'
import { FeaturedProjectCard } from '../projects/FeaturedProjectCard'
import { ProjectCard } from '../projects/ProjectCard'
import { ProjectDetailModal } from '../projects/ProjectDetailModal'
import { ProjectPagination } from '../projects/ProjectPagination'

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [highlightedIdx, setHighlightedIdx] = useState(0)

  const showcaseTrackRef = useRef<HTMLDivElement | null>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS_DATA
    return PROJECTS_DATA.filter((p) => p.categories.includes(activeCategory))
  }, [activeCategory])

  const featuredProject = filteredProjects.find((p) => p.featured) ?? null
  const gridProjects = featuredProject
    ? filteredProjects.filter((p) => p.id !== featuredProject.id)
    : filteredProjects

  useEffect(() => {
    setHighlightedIdx(0)
  }, [activeCategory])

  const handlePaginationChange = (nextIdx: number) => {
    setHighlightedIdx(nextIdx)
    const cardEl = cardRefs.current[nextIdx]
    if (
      cardEl &&
      showcaseTrackRef.current &&
      showcaseTrackRef.current.scrollWidth > showcaseTrackRef.current.clientWidth
    ) {
      cardEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }

  const handleModalNav = (direction: -1 | 1) => {
    if (!selectedProject || filteredProjects.length === 0) return
    const idx = filteredProjects.findIndex((p) => p.id === selectedProject.id)
    const nextIdx = (idx + direction + filteredProjects.length) % filteredProjects.length
    setSelectedProject(filteredProjects[nextIdx])
  }

  return (
    <section
      id="projects"
      aria-label="Projects Showcase"
      className="relative min-h-screen w-full overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFF8F2]/45 via-[#FFF8F2]/62 to-[#FCEDE3]/50 transition-colors duration-900 dark:from-[#0c0b0a]/45 dark:via-[#0c0b0a]/58 dark:to-[#0c0b0a]/45"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* 1. Original Heading & Short Introduction */}
        <header className="max-w-xl">
          <SectionEyebrow
            label={PROJECTS_HEADER.eyebrow}
            delay={0.06}
            lineWidthClass="w-20 sm:w-28"
          />

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-serif text-[clamp(2.55rem,5vw,4.15rem)] font-bold italic leading-[1.03] tracking-[-0.025em] text-[#14110e] transition-colors duration-900 dark:text-[#f4ede2]"
          >
            <span>Proj</span>
            <span className="text-[#eb610e]">ects.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-[42ch] text-[0.96rem] leading-[1.6] text-[#28221d] dark:text-[#e3d9cb] sm:text-[1.02rem]"
          >
            {PROJECTS_HEADER.subtitle}
          </motion.p>
        </header>

        {/* 2. Interactive Category Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 sm:mt-8"
        >
          <ProjectFilterBar
            activeCategory={activeCategory}
            onChange={setActiveCategory}
          />
        </motion.div>

        {/* 3. Featured Velquix Card + 4-Column Project Grid */}
        <div className="mt-6 space-y-5 sm:mt-7 sm:space-y-6">
          <AnimatePresence mode="popLayout">
            {featuredProject && (
              <FeaturedProjectCard
                key={featuredProject.id}
                project={featuredProject}
                onSelect={setSelectedProject}
              />
            )}
          </AnimatePresence>

          <div
            ref={showcaseTrackRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:snap-none md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-4 lg:gap-5"
          >
            <AnimatePresence mode="popLayout">
              {gridProjects.map((project, idx) => (
                <div
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el
                  }}
                  className="w-[82vw] max-w-[330px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink"
                >
                  <ProjectCard
                    project={project}
                    index={idx}
                    isHighlighted={idx === highlightedIdx}
                    onSelect={(item) => {
                      setHighlightedIdx(idx)
                      setSelectedProject(item)
                    }}
                  />
                </div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* 4. Interactive Project Pagination / Navigation */}
        <div className="mt-7">
          <ProjectPagination
            total={gridProjects.length}
            activeIndex={highlightedIdx}
            onChange={handlePaginationChange}
          />
        </div>
      </div>

      {/* Interactive Project Details Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={() => handleModalNav(-1)}
        onNext={() => handleModalNav(1)}
        hasMultiple={filteredProjects.length > 1}
      />
    </section>
  )
}
