/**
 * Honkai: Star Rail splash art served from the Fandom wiki CDN.
 * These files belong to HoYoverse; the skin hotlinks them as a personal local
 * wallpaper and does not vendor the binaries.
 */
export const STAR_RAIL_WALLPAPERS = [
  {
    id: 'kafka',
    nameEn: 'KAFKA',
    nameZh: '卡芙卡',
    url: 'https://static.wikia.nocookie.net/houkai-star-rail/images/9/95/Character_Kafka_Splash_Art.png/revision/latest?cb=20230809042240',
  },
  {
    id: 'firefly',
    nameEn: 'FIREFLY',
    nameZh: '流萤',
    url: 'https://static.wikia.nocookie.net/houkai-star-rail/images/3/38/Character_Firefly_Splash_Art.png/revision/latest?cb=20241007220547',
  },
  {
    id: 'acheron',
    nameEn: 'ACHERON',
    nameZh: '黄泉',
    url: 'https://static.wikia.nocookie.net/houkai-star-rail/images/7/78/Character_Acheron_Splash_Art.png/revision/latest?cb=20240327021325',
  },
  {
    id: 'black-swan',
    nameEn: 'BLACK SWAN',
    nameZh: '黑天鹅',
    url: 'https://static.wikia.nocookie.net/houkai-star-rail/images/f/fd/Character_Black_Swan_Splash_Art.png/revision/latest?cb=20240220023547',
  },
  {
    id: 'silver-wolf',
    nameEn: 'SILVER WOLF',
    nameZh: '银狼',
    url: 'https://static.wikia.nocookie.net/houkai-star-rail/images/6/60/Character_Silver_Wolf_Splash_Art.png/revision/latest?cb=20230216230911',
  },
] as const

/** localStorage key for the last chosen splash id. */
export const WALLPAPER_STORAGE_KEY = 'dsh-star-rail-wallpaper'

/** Mounted wallpaper host id. */
export const WALLPAPER_ELEMENT_ID = 'star-rail-wallpaper'

/** Nameplate button id, painted above the shell so it stays clickable. */
export const WALLPAPER_PLATE_ID = 'star-rail-wallpaper-plate'

/**
 * Resolve a stored splash id to a catalog index, defaulting to Kafka.
 * @param id - Stored wallpaper id, if any.
 * @returns a catalog index.
 */
export function wallpaperIndexFor(id: string | null | undefined): number {
  const index = STAR_RAIL_WALLPAPERS.findIndex(item => item.id === id)
  return index >= 0 ? index : 0
}
