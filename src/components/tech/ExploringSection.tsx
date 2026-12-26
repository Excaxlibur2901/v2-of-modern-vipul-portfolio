import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BarChart3,
  CloudCog,
  Cpu,
  Infinity as InfinityIcon,
  Layers,
  Rocket,
  Sparkles,
  X,
} from 'lucide-react'
import { CURRENTLY_EXPLORING, type ExploringItem } from '../../data/techInterests'

function renderExploringIcon(icon: ExploringItem['icon']) {
  const cls = 'h-4 w-4 shrink-0 text-[#eb610e] transition-transform duration-300 group-hover:scale-110'
  switch (icon) {
    case 'sparkles':
      return <Sparkles className={cls} />
    case 'infinity':
      return <InfinityIcon className={cls} />
    case 'layers':
      return <Layers className={cls} />
    case 'cloud':
      return <CloudCog className={cls} />
    case 'chart':
      return <BarChart3 className={cls} />
    case 'cpu':
      return <Cpu className={cls} />
  }
}

export function ExploringSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = CURRENTLY_EXPLORING.find((e) => e.id === selectedId) ?? null

  return (
    <section aria-labelledby="exploring-heading">
      <div className="flex items-center gap-2.5">
        <Rocket className="h-5 w-5 text-[#eb610e]" strokeWidth={2.2} />
        <h3
          id="exploring-heading"
          className="font-serif text-[1.55rem] font-semibold italic leading-tight text-[#14110e] dark:text-[#f4ede2] sm:text-[1.75rem]"
        >
          Currently Exploring
        </h3>
      </div>
      <p className="mt-1 text-[0.86rem] text-[#5c5349] dark:text-[#b8ae9f]">
        Technologies and concepts I&apos;m learning and experimenting with.
      </p>

      <div className="mt-4 flex flex-wrap gap-2.5">
        {CURRENTLY_EXPLORING.map((item, idx) => {
          const isSelected = item.id === selectedId
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedId((curr) => (curr === item.id ? null : item.id))}
              aria-expanded={isSelected}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.36, delay: 0.06 + idx * 0.04 }}
              whileHover={{ y: -2 }}
              className={`group inline-flex cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2 text-[0.83rem] font-medium backdrop-blur-sm transition-all duration-250 ${
                isSelected
                  ? 'border-[#F36B21] bg-[#F36B21]/14 text-[#171717] shadow-[0_10px_24px_-12px_rgba(243,107,33,0.4)] dark:text-[#f4ede2]'
                  : 'border-[#F2D8C7] bg-[#FFFCF9]/94 text-[#171717] hover:border-[#F36B21]/60 hover:bg-[#FFFCF9] dark:border-[#ea6a19]/42 dark:bg-[#17120e]/82 dark:text-[#efe7db] dark:hover:border-[#ea6a19]/75'
              }`}
            >
              {renderExploringIcon(item.icon)}
              <span>{item.title}</span>
            </motion.button>
          )
        })}
      </div>

      <AnimatePresence initial={false} mode="wait">
        {selected && (
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -4 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#eb610e]/35 bg-[#fffcf7]/95 px-4 py-2.5 text-[0.82rem] text-[#2e2924] dark:bg-[#171310]/92 dark:text-[#dfd5c7]">
              <span>{selected.note}</span>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close exploring note"
                className="shrink-0 cursor-pointer rounded-full p-1 text-[#6f6458] hover:text-[#eb610e]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
