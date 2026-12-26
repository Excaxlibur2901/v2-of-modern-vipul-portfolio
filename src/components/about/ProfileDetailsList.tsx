import { motion } from 'framer-motion'
import { Building2, GraduationCap, MapPin } from 'lucide-react'
import { PROFILE_DETAILS, type ProfileDetail } from '../../data/about'

function renderDetailIcon(icon: ProfileDetail['icon']) {
  const iconClass =
    'h-[1.1rem] w-[1.1rem] shrink-0 text-[#1c1814] transition-colors duration-300 group-hover:text-[#eb610e] dark:text-[#f4ede2]/90'
  switch (icon) {
    case 'education':
      return <GraduationCap className={iconClass} strokeWidth={1.75} />
    case 'institution':
      return <Building2 className={iconClass} strokeWidth={1.75} />
    case 'location':
      return <MapPin className={iconClass} strokeWidth={1.75} />
  }
}

export function ProfileDetailsList() {
  return (
    <motion.ul
      aria-label="Education and location details"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-3.5 sm:gap-4"
    >
      {PROFILE_DETAILS.map((detail) => (
        <li
          key={detail.id}
          className="group flex items-center gap-3 text-[0.95rem] font-medium tracking-[0.002em] text-[#1f1a16] transition-colors duration-300 hover:text-[#14110e] dark:font-normal dark:text-[#ece3d6]/92 dark:hover:text-[#f4ede2] sm:text-[0.99rem]"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-transparent transition-all duration-300 group-hover:border-[#eb610e]/25 group-hover:bg-[#eb610e]/10">
            {renderDetailIcon(detail.icon)}
          </span>
          <span className="leading-snug">{detail.label}</span>
        </li>
      ))}
    </motion.ul>
  )
}
