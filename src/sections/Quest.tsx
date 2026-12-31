import { site } from '../data/site'

export function Quest() {
  return (
    <section className="quest" id="quest" aria-labelledby="quest-title">
      <div className="wrap quest-grid">
        <div>
          <h2 id="quest-title">Designed for Meta Quest</h2>
          <p>
            Built for color passthrough and two Touch controllers. One hand holds the slingshot, the other pulls the band.
          </p>
          <ul className="devices">
            <li>Meta Quest 3</li>
            <li>Meta Quest 3S</li>
          </ul>
          <div className="buttons">
            <a className="button button-gold" href={site.followUrl || '#contact'}>
              Follow the Development
            </a>
            {site.storeUrl ? (
              <a className="button button-light" href={site.storeUrl}>
                View in the Meta Horizon Store
              </a>
            ) : (
              <span className="store-soon">Not released yet. The Meta Horizon Store page will be linked here.</span>
            )}
          </div>
        </div>
        <div className="visor" aria-hidden="true">
          <svg viewBox="0 0 560 330">
            <defs>
              <linearGradient id="shell" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="1" stopColor="#c9d8ea" />
              </linearGradient>
              <clipPath id="visor-view">
                <path d="M126 78h308c52 0 80 30 80 84 0 60-28 98-80 98-46 0-60-10-88-32-42-32-90-32-132 0-28 22-42 32-88 32-52 0-80-38-80-98 0-54 28-84 80-84z" />
              </clipPath>
            </defs>
            <ellipse cx="280" cy="112" rx="226" ry="84" fill="none" stroke="#e8f0f8" strokeWidth="24" />
            <ellipse cx="280" cy="112" rx="214" ry="72" fill="none" stroke="#9fb6cf" strokeWidth="6" />
            <path fill="url(#shell)" d="M122 58h316c64 0 98 38 98 104 0 74-36 120-100 120-54 0-72-14-102-38-34-26-74-26-108 0-30 24-48 38-102 38-64 0-100-46-100-120 0-66 34-104 98-104z" />
            <image href="/images/art/island-sm.webp" x="36" y="-30" width="490" height="490" clipPath="url(#visor-view)" preserveAspectRatio="xMidYMid slice" />
            <path fill="#fff" opacity=".2" clipPath="url(#visor-view)" d="M60 60h120L90 280H-20z" />
          </svg>
          <img src="/images/hero/dragon-fire.webp" width="640" height="348" alt="" loading="lazy" />
        </div>
      </div>
    </section>
  )
}
