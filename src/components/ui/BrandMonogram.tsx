import { useScrollController } from '../../context/ScrollContext'

interface BrandMonogramProps {
  className?: string
  size?: 'md' | 'sm'
  onClick?: () => void
}

export function BrandMonogram({ className = '', size = 'md', onClick }: BrandMonogramProps) {
  const { scrollToSection } = useScrollController()
  const textSize = size === 'sm' ? 'text-[1.45rem]' : 'text-[1.7rem] sm:text-[1.95rem]'
  const barSize = size === 'sm' ? 'h-[3px] w-[14px]' : 'h-[3.5px] w-[16px] sm:w-[19px]'

  return (
    <a
      href="#home"
      onClick={(e) => {
        e.preventDefault()
        onClick?.()
        scrollToSection('home')
      }}
      aria-label="Vipul Ahirrao — Scroll to Home"
      className={`group inline-flex items-baseline gap-[2px] select-none transition-opacity duration-300 hover:opacity-85 ${className}`}
    >
      <span
        className={`font-serif font-bold tracking-[-0.06em] leading-none text-[#14110e] transition-colors duration-400 dark:text-[#f4ede2] ${textSize}`}
      >
        VA
      </span>
      <span
        aria-hidden="true"
        className={`inline-block rounded-[1px] bg-[#eb610e] transition-all duration-300 group-hover:w-[24px] group-hover:bg-[#f4721e] ${barSize}`}
      />
    </a>
  )
}
