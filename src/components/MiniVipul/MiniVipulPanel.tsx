import { AnimatePresence, motion } from 'framer-motion'
import { FolderCode, Home, Layers, Move, RotateCcw, Send, Trophy, User, X } from 'lucide-react'
import { NAV_ITEMS, type SectionId } from '../../data/about'
import {
  resolveSpriteAsset,
  SECTION_COMPANION_PROFILES,
  type CompanionEdge,
  type VerticalPlacement,
} from './miniVipulAssets'

interface MiniVipulPanelProps {
  isOpen: boolean
  activeSection: SectionId
  hasCustomPosition: boolean
  onResetPosition: () => void
  onNavigate: (id: SectionId) => void
  onClose: () => void
  edge: CompanionEdge
  verticalPlacement: VerticalPlacement
  isDark: boolean
  reducedMotion: boolean
}

const SECTION_ICONS: Record<SectionId, typeof Home> = {
  home: Home,
  about: User,
  projects: FolderCode,
  experience: Trophy,
  'tech-interests': Layers,
  contact: Send,
}

export function MiniVipulPanel({
  isOpen,
  activeSection,
  hasCustomPosition,
  onResetPosition,
  onNavigate,
  onClose,
  edge,
  verticalPlacement,
  isDark,
  reducedMotion,
}: MiniVipulPanelProps) {
  const activeNavItem = NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0]
  const activeProfile = SECTION_COMPANION_PROFILES[activeSection] ?? SECTION_COMPANION_PROFILES.home
  const avatarAsset = resolveSpriteAsset(activeProfile.pose)
  const showBelow = verticalPlacement === 'bottom'

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.aside
          role="dialog"
          aria-label="Mini Vipul navigation companion"
          initial={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: showBelow ? -12 : 14, scale: 0.95 }
          }
          animate={
            reducedMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          exit={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: showBelow ? -8 : 10, scale: 0.96 }
          }
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto absolute z-30 w-[min(312px,calc(100vw-24px))] overflow-hidden rounded-2xl border p-4 shadow-2xl backdrop-blur-xl ${
            showBelow ? 'top-full mt-3' : 'bottom-full mb-3'
          } ${edge === 'left' ? 'left-0' : 'right-0'} ${
            isDark
              ? 'border-[#F36B21]/25 bg-[#171310]/95 text-[#f4ede2] shadow-black/70'
              : 'border-[#F2D8C7] bg-[#FFFCF9]/95 text-[#171717] shadow-[#c48157]/20'
          }`}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border ${
                  isDark
                    ? 'border-[#F36B21]/30 bg-[#241d18]'
                    : 'border-[#F2D8C7] bg-[#FCEDE3]'
                }`}
              >
                <img
                  src={avatarAsset.path}
                  alt={`Mini Vipul — ${activeProfile.title}`}
                  className="h-11 w-11 object-contain object-bottom"
                  draggable={false}
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold tracking-tight">
                  Hey there! I&apos;m Mini Vipul.
                </p>
                <div className="mt-1 flex items-center gap-1.5 text-[11px]">
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono uppercase tracking-wider ${
                      isDark
                        ? 'bg-[#F36B21]/18 text-[#ff9352]'
                        : 'bg-[#FCEDE3] text-[#c84d0c]'
                    }`}
                  >
                    {activeNavItem.number} · {activeNavItem.label}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Mini Vipul companion panel"
              className={`rounded-lg p-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B21] ${
                isDark
                  ? 'text-[#c2b5a8] hover:bg-white/10 hover:text-[#f4ede2]'
                  : 'text-[#625B55] hover:bg-[#FCEDE3] hover:text-[#171717]'
              }`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Quick section navigation */}
          <div className="mt-3.5">
            <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.14em] opacity-70">
              Where would you like to go?
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = SECTION_ICONS[item.id]
                const isActive = item.id === activeSection
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className={`group flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B21] ${
                      isActive
                        ? isDark
                          ? 'border-[#F36B21]/60 bg-[#F36B21]/16 text-[#f4ede2]'
                          : 'border-[#F36B21]/55 bg-[#FCEDE3] text-[#171717]'
                        : isDark
                          ? 'border-white/10 bg-[#211b17]/75 text-[#d7cbc0] hover:border-[#F36B21]/35 hover:bg-[#2a221d]'
                          : 'border-[#F2D8C7]/80 bg-[#FFF8F2] text-[#3a3531] hover:border-[#F36B21]/45 hover:bg-[#FCEDE3]/70'
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                        isActive
                          ? 'text-[#F36B21]'
                          : 'text-[#F36B21]/75 group-hover:text-[#F36B21]'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Drag status / reset */}
          <div
            className={`mt-3 flex items-center justify-between border-t pt-2.5 text-[11px] ${
              isDark ? 'border-white/10 text-[#b7aa9d]' : 'border-[#F2D8C7] text-[#625B55]'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <Move className="h-3 w-3 text-[#F36B21]" />
              <span>Drag Mini Vipul anywhere</span>
            </span>
            {hasCustomPosition ? (
              <button
                type="button"
                onClick={onResetPosition}
                className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-medium text-[#F36B21] transition-colors hover:bg-[#F36B21]/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F36B21]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Auto-follow</span>
              </button>
            ) : null}
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  )
}
