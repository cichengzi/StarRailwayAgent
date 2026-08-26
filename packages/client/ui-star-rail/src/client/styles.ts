import type { Context } from '@deepseek-ai/cordis'
import atmosphere from './atmosphere.css?inline'

const PLUGIN_ID = '@deepseek-ai/dsh-client-ui-star-rail'

/**
 * Mount the starfield atmosphere sheet for exactly the owning plugin lifetime.
 * @param ctx - Owning plugin context.
 */
export function installStarRailStyles(ctx: Context): void {
  /* v8 ignore next -- node e2e can boot the client tree without a document */
  if (typeof document === 'undefined') return
  ctx.effect(() => {
    const tag = document.createElement('style')
    tag.dataset.plugin = PLUGIN_ID
    tag.dataset.pluginCss = `${PLUGIN_ID}/atmosphere.css`
    tag.textContent = atmosphere
    document.head.appendChild(tag)
    return () => { tag.remove() }
  }, 'star-rail: atmosphere stylesheet')
}
