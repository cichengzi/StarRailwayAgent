import type { HeroBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-conversation/client'
import type { SidebarBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-sidebar/client'
import { STAR_RAIL_BADGE, STAR_RAIL_WORDMARK } from './identity.ts'
import css from './Brand.module.css'

type StarRailBrandMarkProps = HeroBrandMarkOwnerProps & SidebarBrandMarkOwnerProps

/**
 * Original geometric Trailblaze mark: a four-point star in an orbital ring.
 * @param props - Host-supplied mark presentation.
 * @returns the star-rail mark.
 */
export function StarRailBrandMark({ size, className }: StarRailBrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={[css.mark, className].filter(Boolean).join(' ')}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
      <path
        d="M12 3.5 L13.4 10.6 L20.5 12 L13.4 13.4 L12 20.5 L10.6 13.4 L3.5 12 L10.6 10.6 Z"
        fill="currentColor"
      />
      <circle cx="12" cy="12" r="1.6" fill="#070914" />
      <path d="M17.8 6.2 L20.2 4.4" stroke="#6ec9e0" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M19.1 8.1 L21.4 7.2" stroke="#6ec9e0" strokeWidth="1" strokeLinecap="round" opacity="0.8" />
    </svg>
  )
}

/**
 * Render the Astral Express wordmark without its independently slotted mark.
 * @returns the star-rail name plate.
 */
export function StarRailBrandName() {
  return (
    <span className={css.wordmark} aria-hidden="true">
      <span className={css.title}>{STAR_RAIL_WORDMARK}</span>
      <span className={css.badge}>{STAR_RAIL_BADGE}</span>
    </span>
  )
}
