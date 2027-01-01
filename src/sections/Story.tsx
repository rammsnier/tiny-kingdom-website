import { useEffect, useRef, useState } from 'react'
import { CloudEdge } from '../components/CloudEdge'
import { scenes } from '../data/story'
import { useTexts } from '../i18n'

/** A picture book that is read from left to right: by swiping, scrolling, the arrow keys or the buttons. */
export function Story() {
  const { t } = useTexts()
  const s = t.story
  const strip = useRef<HTMLOListElement>(null)
  const [at, setAt] = useState(0)
  /** Where a button or key is taking the book, so that quick presses count from there and not from the page in between. */
  const target = useRef<number | null>(null)

  useEffect(() => {
    const el = strip.current
    if (!el) return
    let rest = 0
    const onScroll = () => {
      clearTimeout(rest)
      rest = window.setTimeout(() => (target.current = null), 180)
      const middle = el.scrollLeft + el.clientWidth / 2
      const pages = [...el.children] as HTMLElement[]
      const off = pages.map((p) => Math.abs(p.offsetLeft + p.offsetWidth / 2 - middle))
      if (target.current === null) setAt(off.indexOf(Math.min(...off)))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(rest)
      el.removeEventListener('scroll', onScroll)
    }
  }, [])

  const go = (by: number) => {
    const el = strip.current
    const to = at + by
    const page = el?.children[to] as HTMLElement | undefined
    if (!el || !page) return
    target.current = to
    setAt(to)
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: page.offsetLeft + page.offsetWidth / 2 - el.clientWidth / 2, behavior: calm ? 'instant' : 'smooth' })
  }

  return (
    <section className="story" id="story" aria-labelledby="story-title">
      <CloudEdge color="var(--cloud)" flip />
      <div className="wrap">
        <h2 id="story-title">
          <span>{s.part}</span> {s.title}
        </h2>
      </div>
      <ol
        className="story-strip"
        ref={strip}
        tabIndex={0}
        aria-label={s.label}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
          e.preventDefault()
          go(e.key === 'ArrowRight' ? 1 : -1)
        }}
      >
        {scenes.map((id) => (
          <li key={id} className="story-page">
            <img
              src={`/images/story/${id}.webp`}
              srcSet={`/images/story/${id}-sm.webp 880w, /images/story/${id}.webp 1760w`}
              sizes="(max-width: 760px) 90vw, 1040px"
              width="1760"
              height="990"
              loading="lazy"
              alt={s.scenes[id].alt}
            />
            <p>{s.scenes[id].text}</p>
          </li>
        ))}
      </ol>
      <div className="wrap story-controls">
        <button type="button" className="button button-navy" disabled={at === 0} onClick={() => go(-1)}>
          {s.previous}
        </button>
        <span aria-hidden="true">
          {at + 1} / {scenes.length}
        </span>
        {at === scenes.length - 1 ? (
          <a className="button button-gold" href="#elements">
            {s.begin}
          </a>
        ) : (
          <button type="button" className="button button-gold" onClick={() => go(1)}>
            {s.next}
          </button>
        )}
      </div>
      <CloudEdge color="var(--cloud)" />
    </section>
  )
}
