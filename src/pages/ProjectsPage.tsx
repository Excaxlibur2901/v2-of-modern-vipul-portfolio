import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  PROJECTS_DATA,
  PROJECTS_HEADER,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects'
import { ABOUT_CONTENT } from '../data/about'
import { useTheme } from '../context/ThemeContext'
import { SunlitAtmosphere } from '../components/environment/SunlitAtmosphere'
import { CloudMistLayer } from '../components/environment/CloudMistLayer'
import { AtmosphereCanvas } from '../components/about/AtmosphereCanvas'
import { SectionEyebrow } from '../components/about/SectionEyebrow'
import { ProjectFilterBar } from '../components/projects/ProjectFilterBar'
import { FeaturedProjectCard } from '../components/projects/FeaturedProjectCard'
import { ProjectCard } from '../components/projects/ProjectCard'
import { ProjectDetailModal } from '../components/projects/ProjectDetailModal'
import { ProjectPagination } from '../components/projects/ProjectPagination'

gsap.registerPlugin(ScrollTrigger)

export function ProjectsPage() {
  const { isDark } = useTheme()
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [highlightedIdx, setHighlightedIdx] = useState(0)

  const pageRef = useRef<HTMLElement | null>(null)
  const skyLayerRef = useRef<HTMLDivElement | null>(null)
  const bottomMountainRef = useRef<HTMLDivElement | null>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const pointerX = useSpring(rawX, { stiffness: 70, damping: 24 })
  const pointerY = useSpring(rawY, { stiffness: 70, damping: 24 })
  const skyX = useTransform(pointerX, [-1, 1], [-8, 8])
  const skyY = useTransform(pointerY, [-1, 1], [-5, 5])

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    rawX.set(((e.clientX - rect.left) / rect.width) * 2 - 1)
    rawY.set(((e.clientY - rect.top) / rect.height) * 2 - 1)
  }

  // Subtle scroll parallax for the Sahyadri sky & lower ridge
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !pageRef.current) return

    const ctx = gsap.context(() => {
      if (skyLayerRef.current) {
        gsap.to(skyLayerRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: pageRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        })
      }
      if (bottomMountainRef.current) {
        gsap.to(bottomMountainRef.current, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: pageRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.85,
          },
        })
      }
    }, pageRef)

    return () => ctx.revert()
  }, [])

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

  const handleModalNav = (direction: -1 | 1) => {
    if (!selectedProject || filteredProjects.length === 0) return
    const idx = filteredProjects.findIndex((p) => p.id === selectedProject.id)
    const nextIdx = (idx + direction + filteredProjects.length) % filteredProjects.length
    setSelectedProject(filteredProjects[nextIdx])
  }

  return (
    <motion.section
      ref={pageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        rawX.set(0)
        rawY.set(0)
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Projects Showcase"
      className="relative min-h-screen w-full overflow-hidden bg-[#fbf7f2] pb-16 pt-[5.25rem] transition-colors duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[#0c0b0a] lg:pt-[5.5rem]"
    >
      {/* Living Atmospheric Sky & Sunbeams */}
      <SunlitAtmosphere />

      {/* Top Panoramic Sahyadri Ridge + Right-Side Maratha Fort Sky */}
      <div
        ref={skyLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[440px] overflow-hidden will-change-transform sm:h-[500px] lg:h-[540px]"
      >
        <motion.div
          style={{ x: skyX, y: skyY }}
          className="animate-camera-breath h-full w-[104%] -ml-[2%] will-change-transform"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.div
                key="proj-sky-dark"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                {/* Mirror dark fort onto the right side matching Projects reference */}
                <img
                  src={ABOUT_CONTENT.fortBgDarkSrc}
                  alt=""
                  className="h-full w-full -scale-x-100 object-cover object-[22%_28%] opacity-85 brightness-[1.05]"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0c0b0a]/55 via-[#0c0b0a]/25 to-[#0c0b0a]" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0c0b0a]/85 via-[#0c0b0a]/30 to-transparent" />
              </motion.div>
            ) : (
              <motion.div
                key="proj-sky-light"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <img
                  src="/images/projects/projects-sky-light.jpg"
                  alt=""
                  className="h-full w-full object-cover object-[center_28%] opacity-95"
                  draggable={false}
                />
                {/* Soft left ivory scrim so heading text stays ultra-crisp */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#fbf7f2]/88 via-[#fbf7f2]/42 to-transparent lg:w-[56%]" />
                <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#fbf7f2] via-[#fbf7f2]/75 to-transparent" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Subtle Drifting Cloud & Mist Ribbons */}
      <CloudMistLayer />

      {/* Bottom Sahyadri Mountain Foothills */}
      <div
        ref={bottomMountainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[220px] overflow-hidden will-change-transform sm:h-[260px]"
      >
        <img
          src={isDark ? ABOUT_CONTENT.mountainsDarkSrc : ABOUT_CONTENT.mountainsLightSrc}
          alt=""
          className="mask-sahyadri-top h-full w-full object-cover object-bottom opacity-75"
          draggable={false}
        />
      </div>

      {/* Floating Dust Motes / Embers */}
      <AtmosphereCanvas />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* 1. Heading & Short Introduction */}
        <header className="max-w-xl pt-3 sm:pt-5">
          <SectionEyebrow
            label={PROJECTS_HEADER.eyebrow}
            delay={0.08}
            lineWidthClass="w-20 sm:w-28"
          />

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-serif text-[clamp(2.55rem,5vw,4.15rem)] font-bold italic leading-[1.03] tracking-[-0.025em] text-[#14110e] transition-colors duration-900 dark:text-[#f4ede2]"
          >
            <span>Proj</span>
            <span className="text-[#eb610e]">ects.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-[42ch] text-[0.96rem] leading-[1.6] text-[#28221d] dark:text-[#e3d9cb] sm:text-[1.02rem]"
          >
            {PROJECTS_HEADER.subtitle}
          </motion.p>
        </header>

        {/* 2. Interactive Category Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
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

          <motion.div
            layout
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          >
            <AnimatePresence mode="popLayout">
              {gridProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  isHighlighted={idx === highlightedIdx}
                  onSelect={(item) => {
                    setHighlightedIdx(idx)
                    setSelectedProject(item)
                  }}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* 4. Interactive Project Pagination / Navigation */}
        <div className="mt-7">
          <ProjectPagination
            total={gridProjects.length}
            activeIndex={highlightedIdx}
            onChange={setHighlightedIdx}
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
    </motion.section>
  )
}
