import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { SOCIAL_LINKS, type SocialLinkItem } from '../../data/contact'

function SocialIconBadge({ id }: { id: SocialLinkItem['id'] }) {
  switch (id) {
    case 'email':
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#eb610e]/22 bg-[#eb610e]/10 text-[#eb610e]">
          <Mail className="h-5 w-5" strokeWidth={2} />
        </span>
      )

    case 'linkedin':
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0a66c2]/20 bg-[#0a66c2]/10 text-[#0a66c2] dark:text-[#3b93ec]">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
          </svg>
        </span>
      )

    case 'github':
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#14110e]/15 bg-[#14110e]/6 text-[#14110e] dark:border-white/15 dark:bg-white/10 dark:text-[#f4ede2]">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
            <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
          </svg>
        </span>
      )

    case 'instagram':
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e1306c]/22 bg-[linear-gradient(135deg,rgba(253,89,73,0.14),rgba(214,36,159,0.14))] text-[#d6249f] dark:text-[#f472b6]">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
          </svg>
        </span>
      )

    case 'spotify':
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1db954]/25 bg-[#1db954]/12 text-[#169c46] dark:text-[#1ed760]">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
            <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.59 14.42a.62.62 0 0 1-.86.2c-2.35-1.44-5.31-1.76-8.8-.96a.62.62 0 1 1-.28-1.22c3.82-.87 7.1-.5 9.74 1.12.29.18.38.57.2.86zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.16a.78.78 0 1 1-.46-1.49c3.64-1.1 8.15-.57 11.24 1.33.36.22.48.7.26 1.06zm.11-2.83C14.7 8.96 9.38 8.78 6.3 9.72a.94.94 0 1 1-.55-1.79c3.54-1.08 9.42-.87 13.13 1.33a.94.94 0 0 1-.96 1.61z" />
          </svg>
        </span>
      )
  }
}

export function SocialLinksList() {
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText('vipulahirrao@gmail.com')
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <ul
      aria-label="Social and direct contact links"
      className="relative flex flex-col gap-3.5 pl-4 before:absolute before:bottom-3 before:left-0 before:top-3 before:w-[1.5px] before:bg-gradient-to-b before:from-[#eb610e]/55 before:via-[#14110e]/16 before:to-transparent dark:before:via-[#f4ede2]/18"
    >
      {SOCIAL_LINKS.map((item, idx) => (
        <motion.li
          key={item.id}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, delay: 0.08 + idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            className="group inline-flex w-full max-w-[340px] items-center justify-between gap-3 rounded-xl border border-transparent px-2.5 py-2 transition-all duration-250 hover:border-[#eb610e]/28 hover:bg-[#fdfaf5]/85 hover:shadow-xs dark:hover:border-[#ea6a19]/30 dark:hover:bg-[#171310]/80"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <SocialIconBadge id={item.id} />
              <div className="min-w-0">
                <div className="text-[0.88rem] font-bold text-[#14110e] transition-colors group-hover:text-[#eb610e] dark:text-[#f4ede2]">
                  {item.label}
                </div>
                <div className="truncate text-[0.82rem] font-medium text-[#4a4138] dark:text-[#c7bbb0]">
                  {item.displayHandle}
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {item.id === 'email' && (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[#6f6458] transition-colors hover:bg-[#eb610e]/12 hover:text-[#eb610e] dark:text-[#a99d8f]"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              )}
              <ArrowUpRight className="h-4 w-4 text-[#eb610e] transition-transform duration-250 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          </a>
        </motion.li>
      ))}
    </ul>
  )
}
