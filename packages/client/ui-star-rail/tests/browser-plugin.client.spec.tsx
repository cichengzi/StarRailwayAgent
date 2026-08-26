// @vitest-environment jsdom
import { Context } from '@deepseek-ai/cordis'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render } from '@testing-library/react'
import { SlotRegistry } from '@deepseek-ai/dsh-client-runtime/client'
import { apply, inject } from '../src/client/index.ts'
import { StarRailBrandMark, StarRailBrandName } from '../src/client/Brand.tsx'
import { STAR_RAIL_BADGE, STAR_RAIL_DOCUMENT_TITLE, STAR_RAIL_WORDMARK, THEME_LAYER } from '../src/client/identity.ts'
import { STAR_RAIL_TOKENS } from '../src/client/tokens.ts'
import { installStarRailStyles } from '../src/client/styles.ts'
import { paintWallpaper, readStoredWallpaperId, writeStoredWallpaperId } from '../src/client/wallpaper.ts'
import { STAR_RAIL_WALLPAPERS, WALLPAPER_ELEMENT_ID, WALLPAPER_PLATE_ID, WALLPAPER_STORAGE_KEY, wallpaperIndexFor } from '../src/client/wallpapers.ts'

const PLUGIN_ID = '@deepseek-ai/dsh-client-ui-star-rail'

afterEach(() => {
  cleanup()
  document.head.querySelectorAll(`style[data-plugin="${PLUGIN_ID}"]`).forEach((node) => { node.remove() })
  document.getElementById(WALLPAPER_ELEMENT_ID)?.remove()
  document.getElementById(WALLPAPER_PLATE_ID)?.remove()
  document.documentElement.removeAttribute('data-star-rail')
  document.title = ''
  localStorage.removeItem(WALLPAPER_STORAGE_KEY)
})

const HOLES = [
  'sidebar.brand.mark',
  'sidebar.brand.name',
  'conversation.hero.brand.mark',
] as const

async function bench(declare = true) {
  const ctx = new Context()
  await ctx.plugin(SlotRegistry).await()
  const slots = ctx.get('slots') as SlotRegistry
  const tokenDispose = vi.fn()
  const overrideTokens = vi.fn(() => tokenDispose)
  ctx.provide('theme', { overrideTokens })
  const declareHoles = () => slots.register({
    name: 'root',
    children: Object.fromEntries(HOLES.map(name => [name, { kind: 'single', scope: 'root' }])),
  } as never, () => null)
  const disposeHoles = declare ? declareHoles() : undefined
  return { ctx, slots, declareHoles, disposeHoles, overrideTokens, tokenDispose }
}

describe('star-rail browser-skin plugin', () => {
  it('declares the slot and theme services it uses', () => {
    expect(inject).toEqual(['slots', 'theme'])
  })

  it('fills declarations before or after apply and removes every occupant on teardown', async () => {
    const before = await bench()
    const fiber = before.ctx.plugin({ inject: [...inject], apply })
    await fiber.await()
    for (const hole of HOLES) expect(before.slots.entries(hole)).toHaveLength(1)

    before.disposeHoles?.()
    for (const hole of HOLES) expect(before.slots.entries(hole)).toHaveLength(0)
    before.declareHoles()
    await Promise.resolve()
    for (const hole of HOLES) expect(before.slots.entries(hole)).toHaveLength(1)

    await fiber.dispose()
    for (const hole of HOLES) expect(before.slots.entries(hole)).toHaveLength(0)

    const after = await bench(false)
    const afterFiber = after.ctx.plugin({ inject: [...inject], apply })
    await afterFiber.await()
    for (const hole of HOLES) expect(after.slots.entries(hole)).toHaveLength(0)
    after.declareHoles()
    await Promise.resolve()
    for (const hole of HOLES) expect(after.slots.entries(hole)).toHaveLength(1)
    await afterFiber.dispose()
  })

  it('stacks the Astral Express token layer and restores chrome on dispose', async () => {
    document.title = 'DeepSeek Harness'
    const subject = await bench()
    const fiber = subject.ctx.plugin({ inject: [...inject], apply })
    await fiber.await()
    expect(subject.overrideTokens).toHaveBeenCalledWith(THEME_LAYER, STAR_RAIL_TOKENS)
    expect(document.title).toBe(STAR_RAIL_DOCUMENT_TITLE)
    expect(document.documentElement.dataset.starRail).toBe('on')
    expect(document.head.querySelector(`style[data-plugin-css="${PLUGIN_ID}/atmosphere.css"]`)).not.toBeNull()
    const wallpaper = document.getElementById(WALLPAPER_ELEMENT_ID)
    expect(wallpaper?.dataset.wallpaper).toBe('kafka')
    expect(wallpaper?.querySelector('img')?.getAttribute('src')).toBe(STAR_RAIL_WALLPAPERS[0].url)
    expect(wallpaper?.querySelector('img')?.getAttribute('referrerpolicy')).toBe('no-referrer')
    expect(document.getElementById(WALLPAPER_PLATE_ID)?.textContent).toContain('KAFKA')

    await fiber.dispose()
    expect(subject.tokenDispose).toHaveBeenCalledOnce()
    expect(document.title).toBe('DeepSeek Harness')
    expect(document.documentElement.dataset.starRail).toBeUndefined()
    expect(document.head.querySelector(`style[data-plugin="${PLUGIN_ID}"]`)).toBeNull()
    expect(document.getElementById(WALLPAPER_ELEMENT_ID)).toBeNull()
    expect(document.getElementById(WALLPAPER_PLATE_ID)).toBeNull()
  })

  it('keeps a prior star-rail flag when the plugin unloads', async () => {
    document.documentElement.dataset.starRail = 'kept'
    const subject = await bench()
    const fiber = subject.ctx.plugin({ inject: [...inject], apply })
    await fiber.await()
    await fiber.dispose()
    expect(document.documentElement.dataset.starRail).toBe('kept')
    delete document.documentElement.dataset.starRail
  })

  it('renders the wordmark and both requested mark sizes', () => {
    const name = render(<StarRailBrandName />)
    expect(name.getByText(STAR_RAIL_WORDMARK)).toBeTruthy()
    expect(name.getByText(STAR_RAIL_BADGE)).toBeTruthy()
    name.unmount()

    const mark = render(<StarRailBrandMark size={34} className="hero-mark" />)
    expect(mark.container.querySelector('svg')?.getAttribute('width')).toBe('34')
    expect(mark.container.querySelector('svg')?.getAttribute('class')).toContain('hero-mark')
    mark.rerender(<StarRailBrandMark size={24} />)
    expect(mark.container.querySelector('svg')?.getAttribute('width')).toBe('24')
  })

  it('gives every token override both palette modes', () => {
    for (const modes of Object.values(STAR_RAIL_TOKENS)) {
      expect(typeof modes.light).toBe('string')
      expect(typeof modes.dark).toBe('string')
    }
  })

  it('mounts the atmosphere sheet through the style helper', async () => {
    const ctx = new Context()
    const fiber = ctx.plugin({
      apply(scope) { installStarRailStyles(scope) },
    })
    await fiber.await()
    const styles = [...document.head.querySelectorAll<HTMLStyleElement>(`style[data-plugin="${PLUGIN_ID}"]`)]
    expect(styles.map(style => style.dataset.pluginCss)).toEqual([`${PLUGIN_ID}/atmosphere.css`])
    await fiber.dispose()
    expect(document.head.querySelectorAll(`style[data-plugin="${PLUGIN_ID}"]`)).toHaveLength(0)
  })

  it('restores a stored splash and cycles the nameplate', async () => {
    localStorage.setItem(WALLPAPER_STORAGE_KEY, 'firefly')
    const subject = await bench()
    const fiber = subject.ctx.plugin({ inject: [...inject], apply })
    await fiber.await()
    const wallpaper = document.getElementById(WALLPAPER_ELEMENT_ID)
    expect(wallpaper?.dataset.wallpaper).toBe('firefly')
    const plate = document.getElementById(WALLPAPER_PLATE_ID)
    expect(plate).toBeTruthy()
    fireEvent.click(plate!)
    expect(wallpaper?.dataset.wallpaper).toBe('acheron')
    expect(plate?.dataset.wallpaper).toBe('acheron')
    expect(readStoredWallpaperId()).toBe('acheron')
    await fiber.dispose()
  })

  it('falls back to Kafka when the stored splash id is unknown', async () => {
    localStorage.setItem(WALLPAPER_STORAGE_KEY, 'unknown-character')
    expect(wallpaperIndexFor('unknown-character')).toBe(0)
    const subject = await bench()
    const fiber = subject.ctx.plugin({ inject: [...inject], apply })
    await fiber.await()
    expect(document.getElementById(WALLPAPER_ELEMENT_ID)?.dataset.wallpaper).toBe('kafka')
    await fiber.dispose()
  })

  it('paints Kafka when the catalog index is out of range and persists ids', () => {
    const host = document.createElement('div')
    host.innerHTML = [
      '<img class="star-rail-wallpaper__art" alt="">',
      '<span class="star-rail-wallpaper__en"></span>',
      '<span class="star-rail-wallpaper__zh"></span>',
    ].join('')
    paintWallpaper(host, 99)
    expect(host.dataset.wallpaper).toBe('kafka')
    expect(host.querySelector('img')?.getAttribute('src')).toBe(STAR_RAIL_WALLPAPERS[0].url)
    writeStoredWallpaperId('silver-wolf')
    expect(readStoredWallpaperId()).toBe('silver-wolf')
    expect(wallpaperIndexFor('silver-wolf')).toBe(4)
    expect(wallpaperIndexFor(undefined)).toBe(0)
    const empty = document.createElement('div')
    paintWallpaper(empty, 1)
    expect(empty.dataset.wallpaper).toBe('firefly')
  })
})
