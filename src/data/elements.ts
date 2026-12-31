export type ElementId = 'fire' | 'ice' | 'electricity' | 'earth'

export const elements: { id: ElementId; color: string; glow: string }[] = [
  { id: 'fire', color: '#c3262b', glow: '#ff8a2a' },
  { id: 'ice', color: '#1f5fc4', glow: '#6fe0ff' },
  { id: 'electricity', color: '#5b3a9e', glow: '#ffe04a' },
  { id: 'earth', color: '#2c7a35', glow: '#9be25a' },
]
