import { AnimatePresence, motion } from 'framer-motion'
import { resolveSpriteAsset, type SpriteSelection } from './miniVipulAssets'

interface MiniVipulMotionProps {
  selection: SpriteSelection
  isDark: boolean
  pointerOffset: { x: number; y: number; rotate: number }
  compact: boolean
  reducedMotion: boolean
  isHovered: boolean
  isDragging: boolean
  isPanelOpen: boolean
}

export function getMiniVipulBoxDimensions(
  selection: SpriteSelection,
  compact: boolean,
): { width: number; height: number } {
  if (selection.category === 'base') {
    return compact ? { width: 46, height: 124 } : { width: 58, height: 156 }
  }
  return compact ? { width: 84, height: 92 } : { width: 112, height: 120 }
}

export function MiniVipulMotion({
  selection,
  isDark,
  pointerOffset,
  compact,
  reducedMotion,
  isHovered,
  isDragging,
  isPanelOpen,
}: MiniVipulMotionProps) {
  const asset = resolveSpriteAsset(selection)
  const dims = getMiniVipulBoxDimensions(selection, compact)
  const spriteKey = `${selection.category}:${selection.key}`

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Subtle warm aura behind companion */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-2 bottom-2 top-3 rounded-full blur-xl transition-opacity duration-300 ${
          isDark ? 'bg-[#F36B21]/20' : 'bg-[#F36B21]/14'
        } ${isHovered || isDragging || isPanelOpen ? 'opacity-95' : 'opacity-45'}`}
      />

      {/* Gentle cursor tracking + drag feedback */}
      <motion.div
        animate={{
          x: reducedMotion || isDragging ? 0 : pointerOffset.x,
          y: reducedMotion || isDragging ? 0 : pointerOffset.y,
          rotate: reducedMotion ? 0 : isDragging ? 1.5 : pointerOffset.rotate,
          scale: isDragging && !reducedMotion ? 1.07 : isHovered && !reducedMotion ? 1.04 : 1,
          width: dims.width,
          height: dims.height,
        }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 22,
          mass: 0.7,
        }}
        className={`relative flex items-end justify-center ${
          !reducedMotion && !isDragging && !isPanelOpen ? 'mv-idle-motion' : ''
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={spriteKey}
            src={asset.path}
            alt={`Mini Vipul — ${asset.label}`}
            width={asset.width}
            height={asset.height}
            draggable={false}
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.96 }
            }
            animate={
              reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: -3, scale: 0.97 }
            }
            transition={{
              duration: reducedMotion ? 0.1 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`h-full w-full object-contain object-bottom ${
              isDark
                ? 'drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]'
                : 'drop-shadow-[0_10px_18px_rgba(104,54,24,0.22)]'
            }`}
          />
        </AnimatePresence>
      </motion.div>

      {/* Subtle grounding shadow */}
      <div
        aria-hidden="true"
        className={`mv-shadow-pulse mt-0.5 h-1.5 rounded-full blur-[2px] ${
          compact ? 'w-12' : 'w-16'
        } ${isDark ? 'bg-black/65' : 'bg-[#7d5238]/30'} ${
          isDragging ? 'opacity-25 scale-75' : ''
        }`}
      />
    </div>
  )
}
