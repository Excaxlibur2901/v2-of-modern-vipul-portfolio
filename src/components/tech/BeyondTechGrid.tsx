import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Gamepad2, X } from 'lucide-react'
import { BEYOND_TECH_INTERESTS, type BeyondTechItem } from '../../data/techInterests'

function InterestCardVisual({ id }: { id: BeyondTechItem['id'] }) {
  if (id === 'anime') {
    return (
      <img
        src="/images/interests/anime.jpg"
        alt="Anime and Japanese torii gate at golden sunset"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    )
  }

  if (id === 'harry-potter') {
    return (
      <img
        src="/images/interests/harry-potter.jpg"
        alt="Highland castle perched on misty cliff at golden twilight"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    )
  }

  if (id === 'fitness') {
    return (
      <img
        src="/images/interests/fitness.jpg"
        alt="Gym barbell illuminated by warm amber sunlight"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    )
  }

  if (id === 'marvel') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(170deg,#5e2612_0%,#c2591b_45%,#1a110e_100%)] transition-transform duration-700 ease-out group-hover:scale-105">
        <svg viewBox="0 0 180 240" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="marvelGlow" cx="50%" cy="38%" r="52%">
              <stop offset="0%" stopColor="#ffd199" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#eb610e" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#140e0b" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="180" height="240" fill="url(#marvelGlow)" />
          <circle cx="90" cy="76" r="34" fill="none" stroke="#ffdfb8" strokeOpacity="0.7" strokeWidth="3.5" />
          <path d="M90 36 L63 116 H75 L82 95 H103 L107 108 H119 L90 36 Z M86 82 L90 67 L96 82 Z" fill="#ffdfb8" fillOpacity="0.92" />
          <path
            d="M0 240 V172 H18 V154 H34 V178 H48 V142 H66 V168 H82 V136 H98 V166 H116 V148 H134 V174 H152 V156 H168 V176 H180 V240 Z"
            fill="#150f0c"
          />
        </svg>
      </div>
    )
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(170deg,#3d2211_0%,#9e4816_42%,#0e110f_100%)] transition-transform duration-700 ease-out group-hover:scale-105">
      <svg viewBox="0 0 180 240" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="musicSun" cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#ffca80" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#d95b16" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0d0b0a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="180" height="240" fill="url(#musicSun)" />
        <path d="M44 240 C44 185 62 162 90 162 C118 162 136 185 136 240 Z" fill="#120e0c" />
        <circle cx="90" cy="116" r="24" fill="#120e0c" />
        <path d="M62 118 C62 86 118 86 118 118" fill="none" stroke="#1b1512" strokeWidth="6" />
        <rect x="57" y="108" width="10" height="22" rx="4" fill="#221a16" />
        <rect x="113" y="108" width="10" height="22" rx="4" fill="#221a16" />
        <circle cx="90" cy="56" r="17" fill="#1DB954" />
        <path d="M80 52 Q90 48 100 53" fill="none" stroke="#0d110e" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M82 57 Q90 54 98 58" fill="none" stroke="#0d110e" strokeWidth="2" strokeLinecap="round" />
        <path d="M84 62 Q90 60 96 63" fill="none" stroke="#0d110e" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    </div>
  )
}

export function BeyondTechGrid() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = BEYOND_TECH_INTERESTS.find((i) => i.id === selectedId) ?? null

  return (
    <section aria-labelledby="beyond-tech-heading">
      <div className="flex items-center gap-2.5">
        <Gamepad2 className="h-5 w-5 text-[#eb610e]" strokeWidth={2.2} />
        <h3
          id="beyond-tech-heading"
          className="font-serif text-[1.55rem] font-semibold italic leading-tight text-[#14110e] dark:text-[#f4ede2] sm:text-[1.75rem]"
        >
          Beyond Tech
        </h3>
      </div>
      <p className="mt-1 text-[0.86rem] text-[#5c5349] dark:text-[#b8ae9f]">
        The interests that keep me balanced, creative and curious.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {BEYOND_TECH_INTERESTS.map((item, idx) => {
          const isSelected = item.id === selectedId
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedId((curr) => (curr === item.id ? null : item.id))}
              aria-expanded={isSelected}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, delay: 0.08 + idx * 0.04 }}
              whileHover={{ y: -3 }}
              className={`group relative flex h-[196px] cursor-pointer flex-col justify-end overflow-hidden rounded-[14px] border text-left transition-all duration-300 ${
                isSelected
                  ? 'border-[#eb610e] shadow-[0_14px_30px_-14px_rgba(235,97,14,0.45)]'
                  : 'border-[#e6d3be] shadow-[0_10px_24px_-16px_rgba(148,78,28,0.22)] hover:border-[#eb610e]/65 dark:border-[#ea6a19]/42 dark:shadow-none dark:hover:border-[#ea6a19]/78'
              } ${idx === 4 ? 'col-span-2 sm:col-span-1' : ''}`}
            >
              <div className="absolute inset-0">
                <InterestCardVisual id={item.id} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a08] via-[#0d0a08]/45 to-transparent" />
              </div>

              <div className="relative z-10 p-3">
                <div className="text-[0.8rem] font-semibold leading-snug text-[#f4ede2] transition-colors group-hover:text-[#f4964c]">
                  {item.title}
                </div>
                {item.subtitle && (
                  <div className="mt-0.5 text-[0.66rem] leading-tight text-[#cfc4b5]">
                    {item.subtitle}
                  </div>
                )}
              </div>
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
              <div>
                <span className="font-semibold text-[#eb610e]">{selected.title}: </span>
                <span>{selected.description}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close interest note"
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
