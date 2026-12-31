import { useRef, useState } from 'react'
import { useTexts } from '../i18n'

export function Promo() {
  const { t } = useTexts()
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  return (
    <section className="promo" aria-labelledby="promo-title">
      <div className="wrap">
        <h2 id="promo-title">{t.promo.title}</h2>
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
            aria-label={t.promo.label}
            onPlay={() => setStarted(true)}
          />
          {!started && (
            <button className="film-play" type="button" onClick={() => video.current?.play()}>
              <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
                <path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z" fill="currentColor" />
              </svg>
              {t.promo.play}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
