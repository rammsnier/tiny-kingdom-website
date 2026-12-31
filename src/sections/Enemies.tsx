import { CloudEdge } from '../components/CloudEdge'
import { Embers } from '../components/Embers'
import { useTexts } from '../i18n'

const enemies = [
  { id: 'dragons', img: '/images/enemies/dragon-fire-breath.webp', size: [1128, 755] },
  { id: 'golems', img: '/images/enemies/golem-giant.webp', size: [1028, 872] },
  { id: 'miniGolems', img: '/images/enemies/mini-golem-boulder.webp', size: [788, 628] },
] as const

export function Enemies() {
  const { t } = useTexts()
  return (
    <section className="enemies" id="enemies" aria-labelledby="enemies-title">
      <CloudEdge color="var(--turquoise)" flip />
      <div className="enemies-scene">
        <img
          src="/images/art/battle-bridge.webp"
          srcSet="/images/art/battle-bridge-sm.webp 900w, /images/art/battle-bridge.webp 1920w"
          sizes="100vw"
          width="1920"
          height="1080"
          loading="lazy"
          alt={t.enemies.alt}
        />
        <Embers count={10} />
      </div>
      <div className="wrap">
        <div className="section-head">
          <h2 id="enemies-title">{t.enemies.title}</h2>
          <p>{t.enemies.text}</p>
        </div>
        <ul className="foes">
          {enemies.map((e) => (
            <li key={e.id} className="foe">
              <div className="foe-art">
                <img src={e.img} width={e.size[0]} height={e.size[1]} alt={t.enemies[e.id].alt} loading="lazy" />
              </div>
              <h3>{t.enemies[e.id].name}</h3>
              <p>{t.enemies[e.id].text}</p>
            </li>
          ))}
        </ul>
      </div>
      <CloudEdge color="#ffe9d2" />
    </section>
  )
}
