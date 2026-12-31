import { RoomScene } from '../components/RoomScene'

const campaign = ['01', '02', '03', '06', '09', '11', '13', '14']

export function Features() {
  return (
    <section className="features" id="features" aria-labelledby="features-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="features-title">Your room, or a world of its own</h2>
          <p>What we are building for the headset. The game is still in development, so details can change before release.</p>
        </div>
        <div className="bento">
          <article className="tile tile-mr">
            <RoomScene />
            <div className="tile-text">
              <h3>Mixed Reality Gameplay</h3>
              <p>Choose where the island goes, then walk around it. Your furniture stays where it is.</p>
              <small>Illustration with a model from the game.</small>
            </div>
          </article>

          <article className="tile tile-combat">
            <img src="/images/art/cavern-sm.webp" width="840" height="473" alt="The hero aims a fire orb at two charging golems" loading="lazy" />
            <div className="tile-text">
              <h3>Elemental Combat</h3>
              <p>Orbs are limited. Pick the right one, or use two elements on the same enemy and see what they do together.</p>
            </div>
          </article>

          <article className="tile tile-growth">
            <div className="growth">
              <img src="/images/ingame/island-early.webp" width="1100" height="529" alt="The island at the start: a castle and three houses" loading="lazy" />
              <img src="/images/ingame/island-grown.webp" width="1300" height="447" alt="The island later: more houses, a windmill and a farm on new land" loading="lazy" />
            </div>
            <div className="tile-text">
              <h3>Kingdom Expansion</h3>
              <p>It starts with a few houses. New land brings more homes, a windmill and fields, and more to protect.</p>
              <small>Early models from development.</small>
            </div>
          </article>

          <article className="tile tile-vr">
            <img src="/images/ingame/elements-virtual.webp" width="512" height="384" alt="A gloved hand with a slingshot above the village and the sea" loading="lazy" />
            <div className="tile-text">
              <h3>VR Mode</h3>
              <p>Prefer to leave the room? Stand on your own little island in the open sea.</p>
              <small>Image from a development build.</small>
            </div>
          </article>

          <article className="tile tile-world">
            <img src="/images/art/island-sm.webp" width="840" height="840" alt="The floating kingdom at sunset" loading="lazy" />
            <div className="tile-text">
              <h3>Immersive Fantasy World</h3>
              <p>Waterfalls, windmills and villagers who go indoors when a dragon flies over.</p>
            </div>
          </article>

          <article className="tile tile-campaign">
            <div className="tile-text">
              <h3>Progressive Campaign</h3>
              <p>Travel from island to island: ice ruins, crystal mines, lava fields. New landscapes, missions and weather wait along the way.</p>
            </div>
            <ul className="levels" tabIndex={0} aria-label="Artwork of campaign islands">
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
