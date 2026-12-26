import { Award, CheckCircle2, Clock, Cross, FileBadge2, Ship } from 'lucide-react'
import type { ProjectItem } from '../../data/projects'

interface ProjectPreviewVisualProps {
  project: ProjectItem
  className?: string
}

/**
 * Renders real photographic/editorial assets for projects with generated imagery,
 * and crafted interactive UI/architectural compositions for Velquix, Hospital OPD,
 * and CertFlow so every card looks art-directed with zero broken images.
 */
export function ProjectPreviewVisual({ project, className = '' }: ProjectPreviewVisualProps) {
  if (project.id === 'velquix') {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[linear-gradient(125deg,#2a160c_0%,#9e4819_34%,#e68635_62%,#161c24_100%)] ${className}`}
      >
        {/* Golden Sunset Harbor & Port Cranes Silhouette */}
        <svg
          viewBox="0 0 640 380"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="harborSun" cx="30%" cy="62%" r="48%">
              <stop offset="0%" stopColor="#ffd79a" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#ef7b24" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#1d1410" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="waterReflect" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e87924" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#0f141b" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <rect width="640" height="380" fill="url(#harborSun)" />
          {/* Harbor cranes */}
          <g stroke="#1b1411" strokeWidth="4" strokeLinecap="round" opacity="0.82">
            <line x1="88" y1="270" x2="88" y2="90" />
            <line x1="88" y1="90" x2="178" y2="128" />
            <line x1="88" y1="130" x2="145" y2="130" />
            <line x1="210" y1="270" x2="210" y2="112" />
            <line x1="210" y1="112" x2="285" y2="144" />
          </g>
          {/* Cargo ship hull & containers */}
          <path d="M40 278 L272 278 L254 308 L52 308 Z" fill="#131920" />
          <rect x="74" y="250" width="38" height="28" rx="2" fill="#d95b16" />
          <rect x="115" y="250" width="42" height="28" rx="2" fill="#234e6b" />
          <rect x="160" y="250" width="36" height="28" rx="2" fill="#eb7e28" />
          <rect x="92" y="226" width="36" height="24" rx="2" fill="#2f6b8a" />
          <rect x="132" y="226" width="40" height="24" rx="2" fill="#c94a12" />
          {/* Sunset water reflection */}
          <rect x="0" y="306" width="640" height="74" fill="url(#waterReflect)" />
        </svg>

        {/* Angled Sleek Dark Maritime Analytics Display */}
        <div className="relative z-10 flex h-full w-full items-center justify-end p-4 sm:p-6">
          <div className="w-[74%] max-w-[380px] rounded-xl border border-white/15 bg-[#0e131a]/92 p-3.5 shadow-[0_22px_44px_-12px_rgba(0,0,0,0.75)] backdrop-blur-md transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:p-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <Ship className="h-3.5 w-3.5 text-[#f47e2c]" />
                <span className="font-serif text-xs font-semibold italic tracking-wide text-[#f4ede2]">
                  Velquix
                </span>
              </div>
              <span className="rounded-full bg-[#ea6a19]/20 px-2 py-0.5 font-mono text-[0.58rem] text-[#f4964c]">
                LIVE ROUTES
              </span>
            </div>

            <div className="mt-3 grid grid-cols-[1.45fr_1fr] gap-2.5">
              {/* Maritime route arc map */}
              <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[#131b24] p-2">
                <svg viewBox="0 0 180 95" className="h-[74px] w-full">
                  <path
                    d="M12 52 Q52 16 92 44 T166 28"
                    fill="none"
                    stroke="#eb610e"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                  <path
                    d="M20 72 Q78 58 135 72"
                    fill="none"
                    stroke="#38bdf8"
                    strokeOpacity="0.6"
                    strokeWidth="1.4"
                  />
                  <circle cx="12" cy="52" r="3" fill="#f47e2c" />
                  <circle cx="92" cy="44" r="3.2" fill="#f47e2c" />
                  <circle cx="166" cy="28" r="3" fill="#38bdf8" />
                </svg>
              </div>

              {/* Freight bar + curve analytics */}
              <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#131b24] p-2">
                <div className="flex h-9 items-end gap-1">
                  {[42, 68, 55, 86, 72, 95].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`flex-1 rounded-t-[2px] ${
                        i >= 4 ? 'bg-[#eb610e]' : 'bg-[#38bdf8]/75'
                      }`}
                    />
                  ))}
                </div>
                <div className="mt-1.5 flex items-center justify-between font-mono text-[0.55rem] text-[#9fb1c4]">
                  <span>CHARTER</span>
                  <span className="text-[#f47e2c]">ML</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (project.id === 'hospital-opd') {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[linear-gradient(145deg,#eef5f9_0%,#fdf6ec_55%,#f4e6d4_100%)] p-3.5 dark:bg-[linear-gradient(145deg,#18212b_0%,#1b1713_100%)] ${className}`}
      >
        {/* Clean Modern Clinical Building + Red Cross */}
        <div className="relative flex h-full w-full flex-col justify-between rounded-lg border border-[#14110e]/10 bg-white/85 p-3 shadow-sm transition-transform duration-500 ease-out group-hover:scale-[1.02] dark:border-white/10 dark:bg-[#14181f]/90">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#dc2626] text-white shadow-xs">
                <Cross className="h-3.5 w-3.5" strokeWidth={2.6} />
              </span>
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[#1f2937] dark:text-[#e5e7eb]">
                OPD Queue
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#eb610e]/12 px-2 py-0.5 text-[0.62rem] font-medium text-[#c34a06] dark:text-[#f47e2c]">
              <Clock className="h-2.5 w-2.5" />
              Wait Estimator
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {['Token #14', 'Token #15', 'Token #16'].map((slot, idx) => (
              <div
                key={slot}
                className={`rounded-md border px-2 py-1.5 text-center ${
                  idx === 0
                    ? 'border-[#eb610e]/45 bg-[#eb610e]/10'
                    : 'border-[#14110e]/10 bg-[#faf7f2] dark:border-white/10 dark:bg-[#1c212b]'
                }`}
              >
                <div className="font-mono text-[0.62rem] font-semibold text-[#14110e] dark:text-[#f4ede2]">
                  {slot}
                </div>
                <div className="mt-0.5 text-[0.55rem] text-[#6b7280] dark:text-[#9ca3af]">
                  {idx === 0 ? 'In Room' : idx === 1 ? 'Next' : 'Queued'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (project.id === 'certflow') {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[linear-gradient(135deg,#f8efe3_0%,#f1e2cf_100%)] p-3.5 dark:bg-[linear-gradient(135deg,#1d1712_0%,#120f0d_100%)] ${className}`}
      >
        {/* Angled Certificate Generator UI Card */}
        <div className="relative flex h-full w-full flex-col justify-between rounded-lg border border-[#14110e]/12 bg-[#fffdf9] p-3 shadow-[0_10px_24px_-12px_rgba(20,17,14,0.22)] transition-transform duration-500 ease-out group-hover:scale-[1.02] dark:border-white/12 dark:bg-[#181411]">
          <div className="flex items-center justify-between border-b border-[#14110e]/10 pb-1.5 dark:border-white/10">
            <div className="flex items-center gap-1.5">
              <FileBadge2 className="h-3.5 w-3.5 text-[#eb610e]" />
              <span className="font-serif text-[0.72rem] font-semibold italic text-[#14110e] dark:text-[#f4ede2]">
                Certificate Batch
              </span>
            </div>
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          </div>

          <div className="flex items-center justify-between gap-2 rounded-md border border-dashed border-[#eb610e]/40 bg-[#fbf7f2] px-2.5 py-2 dark:bg-[#120f0d]">
            <div>
              <div className="h-1.5 w-20 rounded-full bg-[#14110e]/75 dark:bg-[#f4ede2]/75" />
              <div className="mt-1.5 h-1.5 w-14 rounded-full bg-[#eb610e]/65" />
            </div>
            <Award className="h-5 w-5 shrink-0 text-[#eb610e]" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <img
      src={project.imageSrc}
      alt={project.imageAlt}
      className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${className}`}
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  )
}
