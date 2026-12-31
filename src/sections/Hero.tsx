import { useEffect, useRef } from 'react'
import { CloudEdge } from '../components/CloudEdge'
import { Embers } from '../components/Embers'
import { site } from '../data/site'
import { useTexts } from '../i18n'

export function Hero() {
  const { t } = useTexts()
  const ref = useRef<HTMLElement>(null)

  // Layers at different depths follow the pointer a little, like leaning toward a diorama.
  useEffect(() => {
    const hero = ref.current
    if (!hero || !matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        hero.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3))
        hero.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3))
      })
    }
    hero.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(frame)
      hero.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <section className="hero" ref={ref}>
      <div className="hero-sky" aria-hidden="true">
        <i className="hero-sun" />
        <div className="layer" style={{ '--d': 0.4 } as React.CSSProperties}>
          <img className="cloud cloud-a" src="/images/hero/cloud-3.webp" alt="" />
          <img className="cloud cloud-b" src="/images/hero/cloud-1.webp" alt="" />
          <img className="cloud cloud-c" src="/images/hero/cloud-4.webp" alt="" />
        </div>
      </div>

      <div className="hero-scene" aria-hidden="true">
        <div className="layer" style={{ '--d': 1 } as React.CSSProperties}>
          <img
            className="hero-island"
            src="/images/hero/island.webp"
            srcSet="/images/hero/island-sm.webp 760w, /images/hero/island.webp 1200w"
            sizes="(max-width: 860px) 100vw, 58vw"
            width="1200"
            height="1107"
            alt=""
          />
        </div>
        <div className="layer" style={{ '--d': 2.2 } as React.CSSProperties}>
          <img className="hero-dragon hero-dragon-red" src="/images/enemies/dragon-fire-breath.webp" width="1128" height="755" alt="" />
          <img className="hero-dragon hero-dragon-green" src="/images/enemies/dragon-moss-right.webp" width="748" height="678" alt="" />
        </div>
      </div>

      <div className="hero-front" aria-hidden="true">
        <div className="layer" style={{ '--d': 3 } as React.CSSProperties}>
          <img className="cloud cloud-d" src="/images/hero/cloud-6.webp" alt="" />
          <img className="hero-golem" src="/images/enemies/golem-giant.webp" width="1028" height="872" alt="" />
          <img className="hero-mini" src="/images/enemies/mini-golem-boulder.webp" width="788" height="628" alt="" />
          <img className="cloud cloud-e" src="/images/hero/cloud-4.webp" alt="" />
        </div>
      </div>
      <Embers />

      <div className="hero-copy">
        <h1>
          <img src="/images/brand/logo-2027.webp" width="1280" height="853" alt={site.game} fetchPriority="high" />
        </h1>
        <p className="hero-tagline">
          {t.hero.tagline[0]} <br />
          {t.hero.tagline[1]}
        </p>
        <div className="buttons">
          <a className="button button-gold" href="#about">
            {t.hero.discover}
          </a>
          <a className="button button-navy" href={site.storeUrl || '#quest'}>
            {site.storeUrl ? t.hero.get : t.hero.soon}
          </a>
        </div>
      </div>
      <CloudEdge color="var(--cloud)" />
    </section>
  )
}
