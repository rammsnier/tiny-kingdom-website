const points = [
  ['Mixed Reality gameplay', 'The island floats in your own room.'],
  ['Elemental slingshot combat', 'Pull, aim and let go with your own hands.'],
  ['A floating island kingdom', 'A castle, a village and the people who live there.'],
  ['Kingdom expansion', 'New land joins the island as you go.'],
  ['Fantasy enemies', 'Dragons above, golems and mini-golems below.'],
  ['Immersive VR gameplay', 'Or leave the room behind for an open sea and sky.'],
]

export function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <figure className="about-art">
          <img
            src="/images/art/quest.webp"
            srcSet="/images/art/quest-sm.webp 840w, /images/art/quest.webp 1672w"
            sizes="(max-width: 960px) 94vw, 56vw"
            width="1672"
            height="941"
            loading="lazy"
            alt="The young hero reaches for a glowing slingshot while golems and dragons gather around the kingdom"
          />
        </figure>
        <div className="about-text">
          <h2 id="about-title">A very small kingdom with very big problems</h2>
          <p>
            Tiny Kingdom: Elemental Siege is a charming mixed reality and virtual reality game where players defend a floating kingdom against
            elemental enemies. Wield a powerful elemental slingshot, master the forces of nature, and protect your growing island kingdom.
          </p>
        </div>
        <ul className="about-points">
          {points.map(([name, text]) => (
            <li key={name}>
              <strong>{name}</strong>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
