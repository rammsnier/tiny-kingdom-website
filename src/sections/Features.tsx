import { RoomScene } from '../components/RoomScene'
import { useTexts } from '../i18n'

const campaign = ['01', '02', '03', '06', '09', '11', '13', '14']

export function Features() {
  const { t } = useTexts()
  const f = t.features
  return (
    <section className="features" id="features" aria-labelledby="features-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="features-title">{f.title}</h2>
          <p>{f.text}</p>
        </div>
        <div className="bento">
          <article className="tile tile-mr">
            <RoomScene />
            <div className="tile-text">
              <h3>{f.mr.name}</h3>
              <p>{f.mr.text}</p>
              <small>{f.mr.note}</small>
            </div>
          </article>

          <article className="tile tile-combat">
            <img src="/images/art/battle-meadow-sm.webp" width="900" height="506" alt={f.combat.alt} loading="lazy" />
            <div className="tile-text">
              <h3>{f.combat.name}</h3>
              <p>{f.combat.text}</p>
            </div>
          </article>

          <article className="tile tile-growth">
            <div className="growth">
              <img src="/images/ingame/island-early.webp" width="1100" height="529" alt={f.growth.altBefore} loading="lazy" />
              <img src="/images/ingame/island-grown.webp" width="1300" height="447" alt={f.growth.altAfter} loading="lazy" />
            </div>
            <div className="tile-text">
              <h3>{f.growth.name}</h3>
              <p>{f.growth.text}</p>
              <small>{f.growth.note}</small>
            </div>
          </article>

          <article className="tile tile-vr">
            <img src="/images/ingame/elements-virtual.webp" width="512" height="384" alt={f.vr.alt} loading="lazy" />
            <div className="tile-text">
              <h3>{f.vr.name}</h3>
              <p>{f.vr.text}</p>
              <small>{f.vr.note}</small>
            </div>
          </article>

          <article className="tile tile-world">
            <img src="/images/art/island-sm.webp" width="840" height="840" alt={f.world.alt} loading="lazy" />
            <div className="tile-text">
              <h3>{f.world.name}</h3>
              <p>{f.world.text}</p>
            </div>
          </article>

          <article className="tile tile-campaign">
            <div className="tile-text">
              <h3>{f.campaign.name}</h3>
              <p>{f.campaign.text}</p>
            </div>
            <ul className="levels" tabIndex={0} aria-label={f.campaign.label}>
              {campaign.map((n) => (
                <li key={n}>
                  <img src={`/images/levels/level-${n}.webp`} width="640" height="700" alt="" loading="lazy" />
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}
