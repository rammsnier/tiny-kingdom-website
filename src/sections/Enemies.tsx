import { CloudEdge } from '../components/CloudEdge'
import { Embers } from '../components/Embers'

const enemies = [
  {
    name: 'Dragons',
    img: '/images/enemies/dragon-purple.webp',
    size: [720, 541],
    alt: 'A purple dragon with wide wings and a toothy grin',
    text: 'They circle the island, dive at the village and answer your shots with their own. Shoot them down, or stop what they throw while it is still in the air.',
  },
  {
    name: 'Golems',
    img: '/images/enemies/golem.webp',
    size: [900, 897],
    alt: 'A large stone golem charging forward with one fist raised',
    text: 'Walking boulders with thick armor and little patience. Earth is the element that breaks it open.',
  },
  {
    name: 'Mini-golems',
    img: '/images/enemies/mini-golem.webp',
    size: [560, 672],
    alt: 'A smaller stone golem marching',
    text: 'Small, stubborn and rarely alone. They climb out of the ground and head straight for the houses.',
  },
]

export function Enemies() {
  return (
    <section className="enemies" id="enemies" aria-labelledby="enemies-title">
      <CloudEdge color="var(--turquoise)" flip />
      <div className="enemies-scene">
        <img
          src="/images/art/siege.webp"
          srcSet="/images/art/siege-sm.webp 840w, /images/art/siege.webp 1520w"
          sizes="100vw"
          width="1520"
          height="846"
          loading="lazy"
          alt="A red dragon and a column of golems advance on the floating castle under a purple storm"
        />
        <Embers count={10} />
      </div>
      <div className="wrap">
        <div className="section-head">
          <h2 id="enemies-title">The siege has begun</h2>
          <p>Three kinds of trouble want your castle. None of them knock.</p>
        </div>
        <ul className="foes">
          {enemies.map((e) => (
            <li key={e.name} className="foe">
              <div className="foe-art">
                <img src={e.img} width={e.size[0]} height={e.size[1]} alt={e.alt} loading="lazy" />
              </div>
              <h3>{e.name}</h3>
              <p>{e.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <CloudEdge color="#ffe9d2" />
    </section>
  )
}
