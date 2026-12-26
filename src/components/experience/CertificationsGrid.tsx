import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BarChart3, Briefcase, Code2, Sparkles, X } from 'lucide-react'
import { INTERNSHIPS_AND_CERTS, type CredentialItem } from '../../data/experience'

function renderCredentialIcon(icon: CredentialItem['icon']) {
  const cls =
    'h-6 w-6 text-[#eb610e] transition-transform duration-300 group-hover:scale-110'
  switch (icon) {
    case 'briefcase':
      return <Briefcase className={cls} strokeWidth={1.75} />
    case 'code':
      return <Code2 className={cls} strokeWidth={1.75} />
    case 'chart':
      return <BarChart3 className={cls} strokeWidth={1.75} />
    case 'spark':
      return <Sparkles className={cls} strokeWidth={1.75} />
  }
}

export function CertificationsGrid() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = INTERNSHIPS_AND_CERTS.find((c) => c.id === selectedId) ?? null

  return (
    <section aria-labelledby="certs-heading">
      <div className="inline-flex items-center gap-2.5 rounded-full bg-[#fbf7f2]/75 px-3 py-1 backdrop-blur-xs dark:bg-[#0c0b0a]/55">
        <span className="font-bold text-[#eb610e]">/</span>
        <h3
          id="certs-heading"
          className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-[#14110e] dark:text-[#e7ddd0]"
        >
          INTERNSHIPS &amp; CERTIFICATIONS
        </h3>
      </div>

      <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        {INTERNSHIPS_AND_CERTS.map((item, idx) => {
          const isSelected = item.id === selectedId
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedId((curr) => (curr === item.id ? null : item.id))}
              aria-expanded={isSelected}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: 0.08 + idx * 0.04 }}
              whileHover={{ y: -2 }}
              className={`group flex cursor-pointer flex-col items-center justify-center rounded-[12px] border px-2.5 py-4 text-center backdrop-blur-sm transition-all duration-300 ${
                isSelected
                  ? 'border-[#F36B21]/75 bg-[#FFFCF9] shadow-[0_12px_26px_-14px_rgba(243,107,33,0.28)] dark:border-[#ea6a19]/75 dark:bg-[#191410]'
                  : 'border-[#F2D8C7] bg-[#FFFCF9]/92 shadow-[0_8px_22px_-16px_rgba(148,78,28,0.18)] hover:border-[#F36B21]/55 hover:bg-[#FFFCF9] dark:border-[#c9b498]/22 dark:bg-[#13100e]/82 dark:shadow-none dark:hover:border-[#ea6a19]/55'
              }`}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eb610e]/8">
                {renderCredentialIcon(item.icon)}
              </span>
              <span className="mt-2.5 text-[0.79rem] font-bold leading-tight text-[#14110e] dark:text-[#f4ede2]">
                {item.title}
              </span>
              <span className="mt-0.5 text-[0.7rem] font-medium text-[#5c5349] dark:text-[#a99d8f]">
                {item.subtitle}
              </span>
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
            <div className="mt-2.5 flex items-center justify-between gap-3 rounded-[10px] border border-[#eb610e]/35 bg-[#fffcf7]/95 px-4 py-3 text-[0.82rem] text-[#2e2924] dark:bg-[#16120f]/92 dark:text-[#dfd5c7]">
              <div>
                <span className="mr-2 rounded-full bg-[#eb610e]/12 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-[#c34a06] dark:text-[#f4964c]">
                  {selected.type}
                </span>
                <span>{selected.detail}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close credential note"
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
