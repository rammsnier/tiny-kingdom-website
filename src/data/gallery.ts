/**
 * The gallery. To add a picture or video:
 *   1. Put the file in public/images/gallery or public/videos.
 *   2. Add an entry below, or give a placeholder a `src`.
 * Nothing else has to change.
 */
export type GalleryKind = 'artwork' | 'gameplay' | 'mixed-reality' | 'virtual-reality' | 'video'

export interface GalleryItem {
  kind: GalleryKind
  title: string
  /** Leave out to show a clearly marked placeholder. */
  src?: string
  /** Smaller version for the grid. Optional. */
  thumb?: string
  /** For videos: the picture before it plays. */
  poster?: string
  alt?: string
  /** Says what kind of picture it is, such as "Development build". */
  note?: string
}

export const galleryKinds: { id: GalleryKind; label: string }[] = [
  { id: 'artwork', label: 'Artwork' },
  { id: 'gameplay', label: 'Gameplay' },
  { id: 'mixed-reality', label: 'Mixed reality' },
  { id: 'virtual-reality', label: 'Virtual reality' },
  { id: 'video', label: 'Videos' },
]

const art = (name: string, title: string, alt: string): GalleryItem => ({
  kind: 'artwork',
  title,
  alt,
  src: `/images/art/${name}.webp`,
  thumb: `/images/art/${name}-sm.webp`,
  note: 'Official artwork',
})

const build = 'Image from a development build'

export const gallery: GalleryItem[] = [
  art('quest', 'The ember slingshot', 'The young hero reaches for a glowing slingshot on a stone pedestal while golems and dragons approach the kingdom'),
  art('cavern', 'Crystal cavern', 'The hero aims a flaming orb at two stone golems in a cave full of blue crystals'),
  art('siege', 'The siege begins', 'A red dragon and an army of golems move toward the castle under a purple storm'),
  art('banners', 'The four elements', 'Banners of fire, ice, electricity and earth hang above four glowing orbs'),
  art('perla', 'Hero and Perla', 'The hero and Perla, a small pink dragon, meet on a hill beside the kingdom'),
  art('island', 'The floating kingdom', 'A castle and a village on a floating island with waterfalls at sunset'),

  { kind: 'gameplay', title: 'A fire orb in flight', src: '/images/ingame/fire-shot.webp', alt: 'A burning orb flies over the village', note: build },
  { kind: 'gameplay', title: 'Protective dome', src: '/images/ingame/dome.webp', alt: 'A blue dome covers the castle and the houses around it', note: build },
  { kind: 'gameplay', title: 'Gameplay screenshot' },
  { kind: 'mixed-reality', title: 'Mixed reality screenshot' },
  { kind: 'mixed-reality', title: 'Mixed reality screenshot' },
  { kind: 'virtual-reality', title: 'Slingshot and element glove', src: '/images/ingame/elements-virtual.webp', alt: 'A gloved hand holds a slingshot loaded with a fire orb above the sea', note: build },
  { kind: 'virtual-reality', title: 'The shield', src: '/images/ingame/parry-virtual.webp', alt: 'A golden shield meets a burning rock above the sea', note: build },
  { kind: 'virtual-reality', title: 'Virtual reality screenshot' },

  { kind: 'video', title: 'Promotional video', src: '/videos/promo.mp4', poster: '/images/art/promo-poster.webp', alt: 'Promotional video of Tiny Kingdom: Elemental Siege', note: 'Animated artwork, not gameplay' },
  { kind: 'video', title: 'Gameplay video' },
  { kind: 'video', title: 'Mixed reality video' },
  { kind: 'video', title: 'Trailer' },
]
