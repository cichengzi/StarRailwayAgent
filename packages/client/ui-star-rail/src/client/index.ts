/**
 * Honkai: Star Rail occupants for the generic browser-brand slots, plus the
 * space-gold glass token layer, character splash wallpaper, and atmosphere sheet.
 */
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-client-ui-theme/client'
import { StarRailBrandMark, StarRailBrandName } from './Brand.tsx'
import { STAR_RAIL_DOCUMENT_TITLE, THEME_LAYER } from './identity.ts'
import { installStarRailStyles } from './styles.ts'
import { STAR_RAIL_TOKENS } from './tokens.ts'
import { installStarRailWallpaper } from './wallpaper.ts'

/** Required services: slot registry and the live theme token stack. */
export const inject = ['slots', 'theme']

/**
 * Paint the Astral Express skin: brand slots, token overrides, splash wallpaper, and tab title.
 * @param ctx - Client root context.
 */
export function apply(ctx: ClientContext): void {
  installStarRailStyles(ctx)
  installStarRailWallpaper(ctx)
  ctx.effect(
    () => ctx.theme.overrideTokens(THEME_LAYER, STAR_RAIL_TOKENS),
    'star-rail: token overrides',
  )
  ctx.effect(() => {
    /* v8 ignore next -- node e2e can boot the client tree without a document */
    if (typeof document === 'undefined') return () => {}
    const previousTitle = document.title
    const previousFlag = document.documentElement.dataset.starRail
    document.title = STAR_RAIL_DOCUMENT_TITLE
    document.documentElement.dataset.starRail = 'on'
    return () => {
      document.title = previousTitle
      if (previousFlag === undefined) document.documentElement.removeAttribute('data-star-rail')
      else document.documentElement.dataset.starRail = previousFlag
    }
  }, 'star-rail: document chrome')
  ctx.slots.inject('sidebar.brand.mark', () =>
    ctx.slots.inject('sidebar.brand.name', () =>
      ctx.slots.inject('conversation.hero.brand.mark', function* () {
        yield ctx.slots.register({ name: 'sidebar.brand.mark' }, StarRailBrandMark)
        yield ctx.slots.register({ name: 'sidebar.brand.name' }, StarRailBrandName)
        yield ctx.slots.register({ name: 'conversation.hero.brand.mark' }, StarRailBrandMark)
      })))
}
