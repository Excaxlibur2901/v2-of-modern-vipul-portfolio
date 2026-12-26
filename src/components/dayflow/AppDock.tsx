import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { EVENING_TOOLS, type EveningTool, type EveningToolId } from '../../data/dayFlow'
import { ToolBrandIcon } from './ToolBrandIcons'

interface DockItemProps {
  tool: EveningTool
  index: number
  mouseX: MotionValue<number>
  isSelected: boolean
  onSelect: (id: EveningToolId) => void
}

function DockItem({
  tool,
  index,
  mouseX,
  isSelected,
  onSelect,
}: DockItemProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const [hovered, setHovered] = useState(false)

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 }
    return val - bounds.x - bounds.width / 2
  })

  // Aceternity UI Floating Dock-inspired spring magnification
  const sizeSync = useTransform(distance, [-110, 0, 110], [34, 46, 34])
  const ySync = useTransform(distance, [-110, 0, 110], [0, -6, 0])

  const size = useSpring(sizeSync, { mass: 0.12, stiffness: 260, damping: 17 })
  const y = useSpring(ySync, { mass: 0.12, stiffness: 260, damping: 17 })

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.88 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.9 }}
      transition={{
        duration: 0.34,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative flex flex-col items-center"
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 5, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            role="tooltip"
            className="pointer-events-none absolute -top-8 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#14110e]/12 bg-[#14110e]/92 px-2 py-0.5 text-[0.65rem] font-medium text-[#FFF8F2] shadow-md backdrop-blur-md dark:border-[#f4ede2]/16 dark:bg-[#1e1a17]/95 dark:text-[#f4ede2]"
          >
            {tool.name}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.button
        ref={ref}
        type="button"
        onClick={() => onSelect(tool.id)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        style={{ width: size, height: size, y }}
        whileTap={{ scale: 0.92 }}
        aria-label={tool.name}
        aria-pressed={isSelected}
        className={`relative flex items-center justify-center rounded-xl border transition-colors duration-200 ${
          isSelected
            ? 'border-[#eb610e]/50 bg-[#eb610e]/12 shadow-[0_0_16px_rgba(235,97,14,0.22)] dark:border-[#f97316]/55 dark:bg-[#f97316]/16'
            : 'border-[#14110e]/10 bg-white/80 hover:border-[#eb610e]/35 hover:bg-white dark:border-[#f4ede2]/12 dark:bg-[#1e1a17]/82 dark:hover:border-[#f4ede2]/28 dark:hover:bg-[#27221e]'
        }`}
      >
        <ToolBrandIcon id={tool.id} className="h-[18px] w-[18px]" />
        {isSelected && (
          <motion.span
            layoutId="compact-dock-dot"
            className="absolute -bottom-[5px] h-1 w-1 rounded-full bg-[#eb610e] dark:bg-[#fb923c]"
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          />
        )}
      </motion.button>
    </motion.div>
  )
}

interface AppDockProps {
  selectedToolId: EveningToolId | null
  onSelectTool: (id: EveningToolId | null) => void
}

export function AppDock({ selectedToolId, onSelectTool }: AppDockProps) {
  const mouseX = useMotionValue(Infinity)
  const selectedTool = EVENING_TOOLS.find((t) => t.id === selectedToolId)

  const handleToggle = (id: EveningToolId) => {
    onSelectTool(selectedToolId === id ? null : id)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-wrap items-center justify-between gap-3 pt-1 sm:justify-end"
    >
      <span className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#7c7165] dark:text-[#9c9184]">
        {selectedTool ? selectedTool.name : 'Evening Dock · 20:00+'}
      </span>

      <div
        role="toolbar"
        aria-label="Evening application dock"
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex h-[50px] items-center gap-1.5 rounded-2xl border border-[#14110e]/10 bg-[#FFFDF9]/80 px-2.5 shadow-[0_10px_28px_-16px_rgba(20,17,14,0.18)] backdrop-blur-xl dark:border-[#f4ede2]/12 dark:bg-[#14110f]/82 dark:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.72)] sm:gap-2"
      >
        {EVENING_TOOLS.map((tool, index) => (
          <DockItem
            key={tool.id}
            tool={tool}
            index={index}
            mouseX={mouseX}
            isSelected={selectedToolId === tool.id}
            onSelect={handleToggle}
          />
        ))}
      </div>
    </motion.div>
  )
}
