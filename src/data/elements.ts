export type ElementId = 'fire' | 'ice' | 'electricity' | 'earth'

export const elements: { id: ElementId; name: string; text: string; color: string; glow: string }[] = [
  { id: 'fire', name: 'Fire', text: 'Powerful impact and burning damage.', color: '#c3262b', glow: '#ff8a2a' },
  { id: 'ice', name: 'Ice', text: 'Slow and freeze enemies.', color: '#1f5fc4', glow: '#6fe0ff' },
  { id: 'electricity', name: 'Electricity', text: 'Chain attacks between enemies.', color: '#5b3a9e', glow: '#ffe04a' },
  { id: 'earth', name: 'Earth', text: 'Break enemy armor.', color: '#2c7a35', glow: '#9be25a' },
]
