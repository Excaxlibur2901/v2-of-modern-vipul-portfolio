import type { ReactNode } from 'react'
import {
  SECTION_TRANSITIONS,
  type SectionTransitionConfig,
} from '../../data/sectionTransitions'
import { ScrollExpand } from './ScrollExpand'

export interface SectionExpandTransitionProps {
  transitionId: SectionTransitionConfig['id']
  children: ReactNode
  enabled?: boolean
  className?: string
}

/**
 * Reusable boundary transition wrapper configured via SECTION_TRANSITIONS.
 * Mounts the incoming section once and animates it from a framed miniature
 * preview into the full-viewport scrollable section.
 */
export function SectionExpandTransition({
  transitionId,
  children,
  enabled = true,
  className = '',
}: SectionExpandTransitionProps) {
  const config = SECTION_TRANSITIONS[transitionId]

  return (
    <ScrollExpand
      eyebrow={config.eyebrow}
      title={config.title}
      scrollHint={config.scrollHint}
      variant={config.variant}
      startScale={config.startScale}
      startRadius={config.startRadius}
      endRadius={config.endRadius}
      scrollDistance={config.scrollDistance}
      enabled={enabled}
      className={className}
    >
      {children}
    </ScrollExpand>
  )
}
