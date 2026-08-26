import type { ThemeTokenModes, ThemeTokenOverrides } from '@deepseek-ai/dsh-client-ui-theme/client'

/** Repeat a value across both palettes when the token is scheme-invariant. */
function both(value: string): ThemeTokenModes {
  return { light: value, dark: value }
}

/**
 * Astral Express token layer. Both palettes stay cinematic navy glass so the
 * character splash remains visible; gold and trailblaze cyan carry the brand.
 * Surfaces the built-in sheets still paint in light (elevated buttons, menus,
 * inverted labels) are overridden here so System/Light cannot wash the skin.
 */
export const STAR_RAIL_TOKENS: ThemeTokenOverrides = {
  '--dsw-alias-bg-base': both('rgba(7, 9, 20, 0.12)'),
  '--dsw-alias-bg-layer-1': both('rgba(12, 16, 36, 0.92)'),
  '--dsw-alias-bg-layer-2': both('rgb(12, 16, 36)'),
  '--dsw-alias-bg-layer-3': both('rgb(18, 22, 48)'),
  '--dsw-alias-bg-module-platform': both('rgb(16, 20, 44)'),
  '--dsw-alias-bg-overlay': both('rgb(10, 13, 32)'),
  '--dsw-alias-bg-mask-1': both('rgba(5, 7, 20, 0.72)'),
  '--dsw-alias-border-l1': both('rgba(232, 200, 114, 0.16)'),
  '--dsw-alias-border-l2': both('rgba(232, 200, 114, 0.28)'),
  '--dsw-alias-border-l3': both('rgba(232, 200, 114, 0.38)'),
  '--dsw-alias-border-inverted': both('rgba(232, 200, 114, 0.12)'),
  '--dsw-alias-brand-primary': both('#f3d19c'),
  '--dsw-alias-brand-primary-invert': both('#1a1408'),
  '--dsw-alias-brand-text': both('#f3d19c'),
  '--dsw-alias-button-contrast-fill': both('#f3d19c'),
  '--dsw-alias-button-elevated-fill': both('rgba(18, 22, 48, 0.78)'),
  '--dsw-alias-button-floating-fill': both('rgba(14, 18, 40, 0.88)'),
  '--dsw-alias-button-floating-hover': both('rgba(232, 200, 114, 0.16)'),
  '--dsw-alias-button-info-fill': both('#e8c872'),
  '--dsw-alias-button-info-hover': both('#f3d19c'),
  '--dsw-alias-button-primary-dimmed': both('rgba(232, 200, 114, 0.22)'),
  '--dsw-alias-button-primary-fill': both('#e8c872'),
  '--dsw-alias-button-primary-hover': both('#ffe7b3'),
  '--dsw-alias-interactive-bg-hover': both('rgba(232, 200, 114, 0.12)'),
  '--dsw-alias-interactive-bg-hover-accent': both('rgba(110, 201, 224, 0.18)'),
  '--dsw-alias-interactive-bg-hover-solid': both('rgba(26, 32, 64, 0.88)'),
  '--dsw-alias-label-primary': both('#f4efe4'),
  '--dsw-alias-label-primary-bluish': both('#f3d19c'),
  '--dsw-alias-label-primary-dimmed': both('#e8dcc4'),
  '--dsw-alias-label-primary-foreground': both('#1a1408'),
  '--dsw-alias-label-primary-inverted': both('#1a1408'),
  '--dsw-alias-label-secondary': both('#c4b8a4'),
  '--dsw-alias-label-tertiary': both('#9a8f7c'),
  '--dsw-alias-label-caption': both('#8a8070'),
  '--dsw-alias-label-dimmed': both('#6e675c'),
  '--dsw-alias-markdown-code-block': both('rgba(12, 16, 32, 0.90)'),
  '--dsw-alias-markdown-inline-code': both('rgba(26, 32, 64, 0.88)'),
  '--dsw-alias-scrollbar-bg-l1': both('rgba(232, 200, 114, 0.28)'),
  '--dsw-alias-scrollbar-bg-l2': both('rgba(232, 200, 114, 0.42)'),
  '--dsw-alias-scrollbar-hover-l1': both('#e8c872'),
  '--dsw-alias-scrollbar-hover-l2': both('#f3d19c'),
  '--dsw-alias-state-business-primary': both('#e8c872'),
  '--dsw-alias-state-business-tertiary': both('rgba(232, 200, 114, 0.16)'),
  '--dsw-specific-sidebar-fill': both('rgba(8, 10, 22, 0.72)'),
  '--dsw-specific-sidebar-nav-item-active': both('rgba(26, 32, 64, 0.88)'),
  '--dsw-specific-sidebar-nav-item-active-accent': both('#e8c872'),
  '--dsw-specific-sidebar-nav-item-hover': both('rgba(23, 28, 52, 0.72)'),
  '--dsw-specific-bubble': both('rgba(14, 18, 38, 0.90)'),
  '--dsw-specific-input-major': both('rgba(12, 16, 36, 0.90)'),
  '--dsw-specific-menu': both('rgba(12, 16, 36, 0.94)'),
  '--dsw-specific-selector': both('rgba(16, 20, 44, 0.88)'),
  '--dsw-specific-tip': both('rgba(16, 20, 44, 0.88)'),
  '--dsw-alias-brand-primary-new-colorprimary-new-color': both('#6ec9e0'),
}
