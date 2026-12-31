/** A row of soft cloud bumps between two sections, in the color of the section below. */
export function CloudEdge({ color, flip = false }: { color: string; flip?: boolean }) {
  return (
    <svg className={`cloud-edge${flip ? ' is-flipped' : ''}`} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" style={{ color }}>
      <path
        opacity=".45"
        fill="currentColor"
        d="M0 120V62c40-26 84-22 112 4 26-44 104-52 142-8 34-34 96-30 122 6 44-40 118-34 148 8 40-46 126-44 160 2 36-32 92-28 120 6 40-44 122-42 156 2 38-34 98-30 126 6 34-36 98-36 130-2 60-36 144-32 224 10v24z"
      />
      <path
        fill="currentColor"
        d="M0 120V96c50-34 104-26 134 0 30-36 104-38 138 0 40-30 96-26 124 2 36-38 116-38 150 0 40-34 110-32 142 2 32-32 96-32 128 0 42-38 124-34 152 0 36-30 98-28 128 0 44-36 116-32 146 2 58-32 130-30 198-6v24z"
      />
    </svg>
  )
}
