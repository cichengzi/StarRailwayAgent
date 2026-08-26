import type { Context } from '@deepseek-ai/cordis'
import {
  STAR_RAIL_WALLPAPERS,
  WALLPAPER_ELEMENT_ID,
  WALLPAPER_PLATE_ID,
  WALLPAPER_STORAGE_KEY,
  wallpaperIndexFor,
} from './wallpapers.ts'

const FALLBACK_WALLPAPER = STAR_RAIL_WALLPAPERS[0]

/**
 * Read the last splash id. Private-mode storage can throw.
 * @returns the stored id, or null when missing/unavailable.
 */
export function readStoredWallpaperId(): string | null {
  try {
    return localStorage.getItem(WALLPAPER_STORAGE_KEY)
  } catch {
    /* v8 ignore next -- private-mode storage can throw */
    return null
  }
}

/**
 * Persist the chosen splash id. Private-mode storage can throw.
 * @param id - Catalog wallpaper id.
 */
export function writeStoredWallpaperId(id: string): void {
  try {
    localStorage.setItem(WALLPAPER_STORAGE_KEY, id)
  } catch {
    /* v8 ignore next -- private-mode storage can throw */
  }
}

/**
 * Paint one catalog entry onto a wallpaper host, nameplate, or combined fixture.
 * @param root - Element containing the art image and/or nameplate captions.
 * @param index - Catalog index.
 */
export function paintWallpaper(root: HTMLElement, index: number): void {
  const wallpaper = STAR_RAIL_WALLPAPERS[index] ?? FALLBACK_WALLPAPER
  const art = root.querySelector<HTMLImageElement>('.star-rail-wallpaper__art')
  const en = root.querySelector('.star-rail-wallpaper__en')
  const zh = root.querySelector('.star-rail-wallpaper__zh')
  if (art) {
    art.src = wallpaper.url
    art.alt = wallpaper.nameZh
  }
  if (en) en.textContent = wallpaper.nameEn
  if (zh) zh.textContent = wallpaper.nameZh
  root.dataset.wallpaper = wallpaper.id
}

/**
 * Mount the character splash layer for the plugin lifetime.
 * @param ctx - Owning plugin context.
 */
export function installStarRailWallpaper(ctx: Context): void {
  /* v8 ignore next -- node e2e can boot the client tree without a document */
  if (typeof document === 'undefined') return
  ctx.effect(() => {
    const layer = document.createElement('div')
    layer.id = WALLPAPER_ELEMENT_ID
    layer.className = 'star-rail-wallpaper'
    layer.innerHTML = [
      '<img class="star-rail-wallpaper__art" alt="" decoding="async" referrerpolicy="no-referrer">',
      '<div class="star-rail-wallpaper__veil" aria-hidden="true"></div>',
    ].join('')
    const plate = document.createElement('button')
    plate.id = WALLPAPER_PLATE_ID
    plate.type = 'button'
    plate.className = 'star-rail-wallpaper__plate'
    plate.setAttribute('aria-label', '切换角色背景')
    plate.innerHTML = [
      '<span class="star-rail-wallpaper__en"></span>',
      '<span class="star-rail-wallpaper__zh"></span>',
    ].join('')
    let index = wallpaperIndexFor(readStoredWallpaperId())
    const paint = (next: number) => {
      paintWallpaper(layer, next)
      paintWallpaper(plate, next)
    }
    paint(index)
    const onCycle = () => {
      index = (index + 1) % STAR_RAIL_WALLPAPERS.length
      const wallpaper = STAR_RAIL_WALLPAPERS[index] ?? FALLBACK_WALLPAPER
      paint(index)
      writeStoredWallpaperId(wallpaper.id)
    }
    plate.addEventListener('click', onCycle)
    document.body.append(layer, plate)
    return () => {
      plate.removeEventListener('click', onCycle)
      plate.remove()
      layer.remove()
    }
  }, 'star-rail: character wallpaper')
}
