import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { CONTACT_HEADER } from '../../data/contact'
import { RESUME_DOWNLOAD_NAME, RESUME_PDF_PATH } from '../../data/resume'
import { SectionEyebrow } from '../about/SectionEyebrow'
import { SocialLinksList } from '../contact/SocialLinksList'
import { ContactFormCard } from '../contact/ContactFormCard'
import { CollaborationBanner } from '../contact/CollaborationBanner'

export function ContactSection() {
  const [presetSignal, setPresetSignal] = useState<{ subject: string; nonce: number } | null>(
    null,
  )

  const handleScheduleCall = () => {
    setPresetSignal({ subject: 'Schedule a Call', nonce: Date.now() })
  }

  return (
    <section
      id="contact"
      aria-label="Contact Vipul Ahirrao"
      className="relative flex min-h-screen w-full items-center overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFF8F2]/42 via-[#FFF8F2]/58 to-[#FCEDE3]/66 transition-colors duration-900 dark:from-[#0c0b0a]/35 dark:via-[#0c0b0a]/48 dark:to-[#08080a]/76"
      />

      {/* Main Two-Column Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-14">
          {/* Left Column: Intro + Social Links */}
          <div>
            <SectionEyebrow
              label={CONTACT_HEADER.eyebrow}
              delay={0.06}
              lineWidthClass="w-20 sm:w-28"
            />

            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-serif text-[clamp(2.55rem,5vw,4.15rem)] font-bold italic leading-[1.03] tracking-[-0.025em] text-[#14110e] transition-colors duration-900 dark:text-[#f4ede2]"
            >
              <span>{CONTACT_HEADER.titlePrefix} </span>
              <span className="text-[#eb610e]">{CONTACT_HEADER.titleAccent}</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3.5 max-w-[42ch] text-[0.96rem] leading-[1.64] text-[#28221d] dark:text-[#e3d9cb] sm:text-[1.02rem]"
            >
              {CONTACT_HEADER.subtitle}
            </motion.p>

            <div className="mt-7">
              <SocialLinksList />
            </div>

            {/* Direct Download Resume Button (no preview popover) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7"
            >
              <a
                href={RESUME_PDF_PATH}
                download={RESUME_DOWNLOAD_NAME}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#eb610e]/50 bg-[#fdfaf5]/92 px-5 py-2.5 text-[0.86rem] font-semibold text-[#c34a06] shadow-[0_10px_24px_-14px_rgba(235,97,14,0.35)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eb610e] hover:text-white dark:border-[#ea6a19]/50 dark:bg-[#17120e]/88 dark:text-[#f4964c] dark:hover:bg-[#ea6a19] dark:hover:text-[#0c0b0a]"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>Download Resume</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Contact Form Card + Collaboration Banner */}
          <div className="flex flex-col gap-4">
            <ContactFormCard presetSubjectSignal={presetSignal} />
            <CollaborationBanner onScheduleCall={handleScheduleCall} />
          </div>
        </div>
      </div>
    </section>
  )
}
