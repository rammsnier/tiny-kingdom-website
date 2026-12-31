import { useEffect, useRef, useState } from 'react'
import { gallery, galleryKinds, type GalleryItem, type GalleryKind } from '../data/gallery'
import { useTexts } from '../i18n'

export function Gallery() {
  const { t, local } = useTexts()
  const words = t.gallery
  const [kind, setKind] = useState<GalleryKind | 'all'>('all')
  const [open, setOpen] = useState<GalleryItem | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const shown = gallery.filter((g) => kind === 'all' || g.kind === kind)
  const real = shown.filter((g) => g.src)

  useEffect(() => {
    const d = dialog.current
    if (open && d && !d.open) d.showModal()
  }, [open])

  const move = (by: number) => {
    if (open) setOpen(real[(real.indexOf(open) + by + real.length) % real.length])
  }

  return (
    <section className="gallery" id="gallery" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="gallery-title">{words.title}</h2>
          <p>{words.text}</p>
        </div>
        <div className="filters" role="group" aria-label={words.filter}>
          {(['all', ...galleryKinds] as const).map((k) => (
            <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
              {k === 'all' ? words.all : words.kinds[k]}
            </button>
          ))}
        </div>
        <ul className="shots">
          {shown.map((g) => (
            <li key={gallery.indexOf(g)} className={`shot shot-${g.kind}`}>
              {g.src ? (
                <button type="button" onClick={() => setOpen(g)} aria-label={`${words.open} ${local(g.title ?? '')}`}>
                  <img src={g.kind === 'video' ? g.poster : (g.thumb ?? g.src)} alt={local(g.alt ?? g.title ?? '')} loading="lazy" />
                  {g.kind === 'video' && <span className="shot-play" aria-hidden="true" />}
                  <span className="shot-caption">
                    <b>{local(g.title ?? '')}</b>
                    {g.note && words.notes[g.note]}
                  </span>
                </button>
              ) : (
                <div className="shot-empty">
                  <b>{words.placeholder}</b>
                  {words.needs[g.kind]}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={local(open?.title ?? '')}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onKeyDown={(e) => {
          if (open?.kind === 'video') return
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
      >
        {open && (
          <figure>
            {open.kind === 'video' ? (
              <video key={open.src} src={open.src} poster={open.poster} controls autoPlay playsInline />
            ) : (
              <img src={open.src} alt={local(open.alt ?? open.title ?? '')} />
            )}
            <figcaption>
              <span>
                <b>{local(open.title ?? '')}</b> {open.note && words.notes[open.note]}
              </span>
              <span className="lightbox-buttons">
                {real.length > 1 && (
                  <>
                    <button type="button" onClick={() => move(-1)}>
                      {words.previous}
                    </button>
                    <button type="button" onClick={() => move(1)}>
                      {words.next}
                    </button>
                  </>
                )}
                <button type="button" onClick={() => dialog.current?.close()}>
                  {words.close}
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  )
}
