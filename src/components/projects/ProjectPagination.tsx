import { ChevronLeft, ChevronRight } from 'lucide-react'

interface ProjectPaginationProps {
  total: number
  activeIndex: number
  onChange: (index: number) => void
}

export function ProjectPagination({
  total,
  activeIndex,
  onChange,
}: ProjectPaginationProps) {
  if (total <= 1) return null

  const handlePrev = () => {
    onChange((activeIndex - 1 + total) % total)
  }

  const handleNext = () => {
    onChange((activeIndex + 1) % total)
  }

  return (
    <div
      aria-label="Project navigation"
      className="flex items-center justify-center gap-5 pt-2"
    >
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous highlighted project"
        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#14110e]/75 transition-colors hover:bg-[#eb610e]/10 hover:text-[#eb610e] dark:text-[#f4ede2]/75"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <div className="flex items-center gap-2.5">
        {Array.from({ length: total }).map((_, idx) => {
          const isCurrent = idx === activeIndex
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onChange(idx)}
              aria-label={`Highlight project ${idx + 1}`}
              aria-current={isCurrent ? 'true' : undefined}
              className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                isCurrent
                  ? 'w-5 bg-[#eb610e] shadow-[0_0_10px_rgba(235,97,14,0.5)]'
                  : 'w-2.5 bg-[#14110e]/22 hover:bg-[#14110e]/45 dark:bg-[#f4ede2]/25 dark:hover:bg-[#f4ede2]/50'
              }`}
            />
          )
        })}
      </div>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Next highlighted project"
        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#14110e]/75 transition-colors hover:bg-[#eb610e]/10 hover:text-[#eb610e] dark:text-[#f4ede2]/75"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  )
}
