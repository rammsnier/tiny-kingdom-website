export function Friend() {
  return (
    <section className="friend" aria-labelledby="friend-title">
      <img
        src="/images/art/perla.webp"
        srcSet="/images/art/perla-sm.webp 840w, /images/art/perla.webp 1672w"
        sizes="100vw"
        width="1672"
        height="930"
        loading="lazy"
        alt="The hero smiles at Perla, a small pink dragon with a red collar"
      />
      <div className="friend-card">
        <h2 id="friend-title">Not every dragon is an enemy</h2>
        <p>Perla would rather help. Set her free and she fights at your side, keeps you company between battles, and expects to be petted for it.</p>
      </div>
    </section>
  )
}
