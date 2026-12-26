import { NAV_ITEMS } from '../../data/about'
import { useScrollController } from '../../context/ScrollContext'
import { BrandMonogram } from '../ui/BrandMonogram'

export function Footer() {
  const { scrollToSection } = useScrollController()
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-20 border-t border-[#171717]/10 bg-[#FCEDE3]/92 backdrop-blur-md transition-colors duration-400 dark:border-[#f4ede2]/10 dark:bg-[#090807]/90">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14">
        <div className="flex flex-col gap-1.5">
          <BrandMonogram size="sm" />
          <p className="text-xs tracking-[0.02em] text-[#6d6256] dark:text-[#8b8072]">
            © {year} Vipul Ahirrao · Rooted in Maharashtra
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium tracking-[0.03em] text-[#453d35] dark:text-[#b8ae9f]">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.id)
                  }}
                  className="transition-colors duration-200 hover:text-[#eb610e]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
