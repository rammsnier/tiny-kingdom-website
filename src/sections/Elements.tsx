import { useState } from 'react'
import { SlingshotRange } from '../components/SlingshotRange'
import { elements, type ElementId } from '../data/elements'
import { useTexts } from '../i18n'

export function Elements() {
  const { t } = useTexts()
  const [chosen, setChosen] = useState<ElementId>('fire')

  return (
    <section className="elements" id="elements" aria-labelledby="elements-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="elements-title">{t.elements.title}</h2>
          <p>{t.elements.text}</p>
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
                  <span className="banner-name">{t.elements.names[e.id]}</span>
                  <span className="banner-text">{t.elements.effects[e.id]}</span>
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
