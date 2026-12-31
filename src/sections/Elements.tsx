import { useState } from 'react'
import { SlingshotRange } from '../components/SlingshotRange'
import { elements, type ElementId } from '../data/elements'

export function Elements() {
  const [chosen, setChosen] = useState<ElementId>('fire')

  return (
    <section className="elements" id="elements" aria-labelledby="elements-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="elements-title">Four elements, one slingshot</h2>
          <p>Every orb does something different. Pick a banner to load it, then try a shot below.</p>
        </div>
        <div className="banner-rod" aria-hidden="true" />
        <ul className="banners">
          {elements.map((e) => (
            <li key={e.id}>
              <button
                type="button"
                className={`banner banner-${e.id}`}
                aria-pressed={chosen === e.id}
                onClick={() => setChosen(e.id)}
                style={{ '--c': e.color, '--g': e.glow } as React.CSSProperties}
              >
                <span className="banner-cloth">
                  <span className="banner-medal">
                    <img src={`/images/elements/${e.id}.webp`} width="320" height="320" alt="" loading="lazy" />
                    <i className="fx" aria-hidden="true" />
                  </span>
                  <span className="banner-name">{e.name}</span>
                  <span className="banner-text">{e.text}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <SlingshotRange element={chosen} />
      </div>
    </section>
  )
}
