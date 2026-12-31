/** A few drifting sparks. Positions are fixed, so the prerendered page and the browser agree. */
export function Embers({ count = 14 }: { count?: number }) {
  return (
    <div className="embers" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37 + 9) % 100}%`,
            top: `${28 + ((i * 23) % 62)}%`,
            animationDelay: `${-((i * 1.7) % 11)}s`,
            animationDuration: `${10 + (i % 5) * 2}s`,
            scale: `${0.6 + (i % 4) * 0.25}`,
          }}
        />
      ))}
    </div>
  )
}
