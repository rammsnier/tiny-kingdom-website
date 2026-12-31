import { useEffect, useRef, useState } from 'react'
import { gallery, galleryKinds, type GalleryItem, type GalleryKind } from '../data/gallery'

const needs: Record<GalleryKind, string> = {
  artwork: 'Artwork to be added',
  gameplay: 'Gameplay capture to be added',
  'mixed-reality': 'Mixed reality capture to be added',
  'virtual-reality': 'Virtual reality capture to be added',
  video: 'Video to be added',
}

export function Gallery() {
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
          <h2 id="gallery-title">Gallery</h2>
          <p>Artwork and first images from development. Captures from the headset will take the marked places.</p>
        </div>
        <div className="filters" role="group" aria-label="Show in the gallery">
          {[{ id: 'all' as const, label: 'Everything' }, ...galleryKinds].map((k) => (
            <button key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => setKind(k.id)}>
              {k.label}
            </button>
          ))}
        </div>
        <ul className="shots">
          {shown.map((g) => (
            <li key={gallery.indexOf(g)} className={`shot shot-${g.kind}`}>
              {g.src ? (
                <button type="button" onClick={() => setOpen(g)} aria-label={`Open ${g.title}`}>
                  <img src={g.kind === 'video' ? g.poster : (g.thumb ?? g.src)} alt={g.alt ?? g.title} loading="lazy" />
                  {g.kind === 'video' && <span className="shot-play" aria-hidden="true" />}
                  <span className="shot-caption">
                    <b>{g.title}</b>
                    {g.note}
                  </span>
                </button>
              ) : (
                <div className="shot-empty">
                  <b>Placeholder</b>
                  {needs[g.kind]}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={open?.title}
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
              <img src={open.src} alt={open.alt ?? open.title} />
            )}
            <figcaption>
              <span>
                <b>{open.title}</b> {open.note}
              </span>
              <span className="lightbox-buttons">
                {real.length > 1 && (
                  <>
                    <button type="button" onClick={() => move(-1)}>
                      Previous
                    </button>
                    <button type="button" onClick={() => move(1)}>
                      Next
                    </button>
                  </>
                )}
                <button type="button" onClick={() => dialog.current?.close()}>
                  Close
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  )
}
