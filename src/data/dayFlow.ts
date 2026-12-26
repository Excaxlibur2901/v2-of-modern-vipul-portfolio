export type ActivityId = 'morning' | 'college' | 'gym' | 'build-explore' | 'sleep'

export type EveningToolId =
  | 'instagram'
  | 'gemini'
  | 'antigravity'
  | 'kiro'
  | 'cursor'
  | 'youtube'
  | 'japanese'

export interface ActivitySlot {
  id: ActivityId
  /** 24-hour start time in Asia/Kolkata (inclusive) */
  startHour: number
  startMinute: number
  /** 24-hour end time in Asia/Kolkata (exclusive). Wraps midnight when end < start. */
  endHour: number
  endMinute: number
  timeLabel: string
  timelineTime: string
  timelineLabel: string
  title: string
  shortTitle: string
  description: string
  icons: ('bed' | 'coffee' | 'graduation-cap' | 'dumbbell' | 'code' | 'moon')[]
  accentDark: string
  accentLight: string
  hasDock?: boolean
  thumbnailSrc: string
  /** Optional dark-theme thumbnail variant */
  thumbnailDarkSrc?: string
  videoSrc?: string
  objectPosition?: string
}

export interface EveningTool {
  id: EveningToolId
  name: string
  shortLabel: string
  accentColor: string
}

export const DAY_FLOW_TIMEZONE = 'Asia/Kolkata'

/**
 * Editable daily schedule evaluated strictly in Asia/Kolkata (IST).
 * All media cards render full-bleed inside the horizontal Depth Carousel.
 */
export const DAY_SCHEDULE: ActivitySlot[] = [
  {
    id: 'morning',
    startHour: 7,
    startMinute: 0,
    endHour: 9,
    endMinute: 0,
    timeLabel: '07:00 AM – 09:00 AM',
    timelineTime: '7 AM',
    timelineLabel: 'Morning',
    title: 'Morning',
    shortTitle: 'Morning',
    description: 'Slow start, coffee, and easing into the day.',
    icons: ['coffee', 'bed'],
    accentDark: '#fbbf24',
    accentLight: '#d97706',
    thumbnailSrc: '/images/projects/projects-sky-light.jpg',
    thumbnailDarkSrc: '/images/about/sahyadri-fort-bg.jpg',
    objectPosition: 'center center',
  },
  {
    id: 'college',
    startHour: 9,
    startMinute: 0,
    endHour: 17,
    endMinute: 0,
    timeLabel: '09:00 AM – 05:00 PM',
    timelineTime: '9 AM',
    timelineLabel: 'College',
    title: 'College',
    shortTitle: 'College',
    description: 'Classes, labs, and campus hours at RCPCOEP.',
    icons: ['graduation-cap'],
    accentDark: '#fb923c',
    accentLight: '#eb610e',
    thumbnailSrc: '/images/day-flow/college-thumbnail.webp',
    videoSrc: '/videos/day-flow/college-preview.mp4',
    objectPosition: 'center 26%',
  },
  {
    id: 'gym',
    startHour: 17,
    startMinute: 30,
    endHour: 19,
    endMinute: 30,
    timeLabel: '05:30 PM – 07:30 PM',
    timelineTime: '5:30 PM',
    timelineLabel: 'Gym',
    title: 'Gym',
    shortTitle: 'Gym',
    description: 'Training session and daily consistency.',
    icons: ['dumbbell'],
    accentDark: '#c084fc',
    accentLight: '#9333ea',
    thumbnailSrc: '/images/interests/fitness.jpg',
    objectPosition: 'center 42%',
  },
  {
    id: 'build-explore',
    startHour: 20,
    startMinute: 0,
    endHour: 1,
    endMinute: 0,
    timeLabel: '08:00 PM onwards',
    timelineTime: '8 PM',
    timelineLabel: 'Build, Create & Explore',
    title: 'Build, Create & Explore',
    shortTitle: 'Build & Explore',
    description: 'Coding, AI tools, and late-night experiments.',
    icons: ['code'],
    accentDark: '#f97316',
    accentLight: '#eb610e',
    hasDock: true,
    thumbnailSrc: '/images/projects/drone-swarm.jpg',
    objectPosition: 'center center',
  },
  {
    id: 'sleep',
    startHour: 1,
    startMinute: 0,
    endHour: 7,
    endMinute: 0,
    timeLabel: '01:00 AM – 07:00 AM',
    timelineTime: '1 AM',
    timelineLabel: 'Sleep',
    title: 'Sleep',
    shortTitle: 'Sleep',
    description: 'Resting and recharging for tomorrow.',
    icons: ['moon'],
    accentDark: '#818cf8',
    accentLight: '#4f46e5',
    thumbnailSrc: '/images/about/sahyadri-ivory.png',
    thumbnailDarkSrc: '/images/about/sahyadri-mountains-bottom.jpg',
    objectPosition: 'center bottom',
  },
]

/**
 * Evening application dock tools (shown for the 8 PM onwards slot).
 */
export const EVENING_TOOLS: EveningTool[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    shortLabel: 'Instagram',
    accentColor: '#E4405F',
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    shortLabel: 'Gemini',
    accentColor: '#4285F4',
  },
  {
    id: 'antigravity',
    name: 'Google Antigravity',
    shortLabel: 'Antigravity',
    accentColor: '#60A5FA',
  },
  {
    id: 'kiro',
    name: 'Kiro',
    shortLabel: 'Kiro',
    accentColor: '#9046FF',
  },
  {
    id: 'cursor',
    name: 'Cursor',
    shortLabel: 'Cursor',
    accentColor: '#A1A1AA',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    shortLabel: 'YouTube',
    accentColor: '#FF0033',
  },
  {
    id: 'japanese',
    name: 'Japanese Course',
    shortLabel: 'Japanese',
    accentColor: '#EF4444',
  },
]

export interface ZonedTimeInfo {
  hours24: number
  hours12: number
  minutes: number
  seconds: number
  period: 'AM' | 'PM'
  dateLabel: string
  dayPhase: 'Morning' | 'Afternoon' | 'Evening' | 'Night'
  totalMinutes: number
  dayProgress: number
  activeSlotIndex: number
  activeSlot: ActivitySlot
  activeSlotProgress: number
  isWithinExactSlot: boolean
}

function getSlotMinutes(hour: number, minute: number) {
  return hour * 60 + minute
}

export function getZonedTimeInfo(now: Date = new Date()): ZonedTimeInfo {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: DAY_FLOW_TIMEZONE,
    hour12: false,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(now)

  const getPart = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? ''

  const rawHour = Number(getPart('hour'))
  const hours24 = rawHour === 24 ? 0 : rawHour
  const minutes = Number(getPart('minute'))
  const seconds = Number(getPart('second'))
  const weekday = getPart('weekday')
  const day = getPart('day')
  const month = getPart('month')

  const period: 'AM' | 'PM' = hours24 >= 12 ? 'PM' : 'AM'
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12
  const dateLabel = `${weekday}, ${day} ${month}`

  let dayPhase: ZonedTimeInfo['dayPhase'] = 'Evening'
  if (hours24 >= 5 && hours24 < 12) dayPhase = 'Morning'
  else if (hours24 >= 12 && hours24 < 17) dayPhase = 'Afternoon'
  else if (hours24 >= 17 && hours24 < 21) dayPhase = 'Evening'
  else dayPhase = 'Night'

  const totalMinutes = hours24 * 60 + minutes
  const totalSeconds = totalMinutes * 60 + seconds
  const dayProgress = Math.min(Math.max(totalSeconds / 86400, 0), 1)

  let activeSlotIndex = -1
  let activeSlotProgress = 0
  let isWithinExactSlot = false

  for (let i = 0; i < DAY_SCHEDULE.length; i++) {
    const slot = DAY_SCHEDULE[i]
    const start = getSlotMinutes(slot.startHour, slot.startMinute)
    const end = getSlotMinutes(slot.endHour, slot.endMinute)

    if (end > start) {
      if (totalMinutes >= start && totalMinutes < end) {
        activeSlotIndex = i
        isWithinExactSlot = true
        activeSlotProgress = Math.min(
          Math.max((totalSeconds - start * 60) / ((end - start) * 60), 0),
          1,
        )
        break
      }
    } else {
      // Crosses midnight (e.g. 20:00 → 01:00)
      if (totalMinutes >= start || totalMinutes < end) {
        activeSlotIndex = i
        isWithinExactSlot = true
        const elapsed =
          totalMinutes >= start
            ? totalSeconds - start * 60
            : (1440 - start) * 60 + totalSeconds
        const duration = (1440 - start + end) * 60
        activeSlotProgress = Math.min(Math.max(elapsed / duration, 0), 1)
        break
      }
    }
  }

  // Handle brief gaps (17:00–17:30 or 19:30–20:00) cleanly by highlighting the upcoming slot
  if (activeSlotIndex === -1) {
    const nextIdx = DAY_SCHEDULE.findIndex(
      (slot) => getSlotMinutes(slot.startHour, slot.startMinute) > totalMinutes,
    )
    activeSlotIndex = nextIdx === -1 ? 3 : nextIdx
    isWithinExactSlot = false
    activeSlotProgress = 0
  }

  return {
    hours24,
    hours12,
    minutes,
    seconds,
    period,
    dateLabel,
    dayPhase,
    totalMinutes,
    dayProgress,
    activeSlotIndex,
    activeSlot: DAY_SCHEDULE[activeSlotIndex],
    activeSlotProgress,
    isWithinExactSlot,
  }
}
