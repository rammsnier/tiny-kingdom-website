import { useRef, useState } from 'react'

export function Promo() {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  return (
    <section className="promo" aria-labelledby="promo-title">
      <div className="wrap">
        <h2 id="promo-title">See the kingdom take flight</h2>
        <div className="film">
          <video
            ref={video}
            src="/videos/promo.mp4"
            poster="/images/art/promo-poster.webp"
            width="864"
            height="496"
            preload="none"
            playsInline
            controls={started}
            aria-label="Promotional video of Tiny Kingdom: Elemental Siege"
            onPlay={() => setStarted(true)}
          />
          {!started && (
            <button className="film-play" type="button" onClick={() => video.current?.play()}>
              <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
                <path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z" fill="currentColor" />
              </svg>
              Play the video
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
