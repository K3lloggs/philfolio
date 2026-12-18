import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion'
import Reveal from './Reveal'
import Parallax from './Parallax'
import { EASE, VIEWPORT } from '../lib/motion'
import { salon } from '../lib/content'

const settle: Variants = {
  hidden: { y: 30, opacity: 0.4 },
  show: { y: 0, opacity: 1, transition: { duration: 1.1, ease: EASE } },
}

export default function Salon() {
  const vid = useRef<HTMLVideoElement>(null)
  const rail = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const chapters = salon.chapters

  // Plays on its own in view, pauses out of view. No clicks needed.
  useEffect(() => {
    const el = vid.current
    if (!el || reduced) return
    // React sets `muted` only as a property, but iPhones check the HTML attribute before they
    // allow autoplay without a tap. Set both.
    el.muted = true
    el.defaultMuted = true
    el.setAttribute('muted', '')
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()),
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduced])

  // Chapter list follows the video frame by frame.
  useEffect(() => {
    const el = vid.current
    const list = rail.current
    if (!el || !list) return
    let raf = 0
    let last = -1
    const tick = () => {
      const t = el.currentTime
      const dur = el.duration || salon.duration
      let i = chapters.length - 1
      while (i > 0 && t < chapters[i].at) i--
      const end = i < chapters.length - 1 ? chapters[i + 1].at : dur
      const p = Math.min(1, Math.max(0, (t - chapters[i].at) / (end - chapters[i].at)))
      list.querySelectorAll<HTMLElement>('li').forEach((li, k) => {
        li.style.setProperty('--p', k < i ? '1' : k === i ? p.toFixed(3) : '0')
      })
      if (i !== last) {
        last = i
        setActive(i)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [chapters])

  const c = chapters[active]

  return (
    <section id="salon">
      <div className="svc-head">
        <Parallax amount={26}>
          <Reveal>
            <p className="kicker">{salon.kicker}</p>
            <h2>
              {salon.lead}
              <em>{salon.accent}</em>
            </h2>
          </Reveal>
        </Parallax>
        <Reveal delay={0.1}>
          <p className="jel-tagline">{salon.tagline}</p>
          <p>{salon.body}</p>
        </Reveal>
      </div>

      <motion.div className="jel-stage salon-stage" initial="hidden" whileInView="show" viewport={VIEWPORT}>
        <motion.div className="salon-phone" variants={settle}>
          <video
            ref={vid}
            src={salon.video}
            poster={salon.poster}
            muted
            autoPlay={!reduced}
            loop
            playsInline
            preload="auto"
            aria-label="Watch Salon app demo"
          />
        </motion.div>

        <div className="salon-side">
          <div className="jel-caption salon-caption" aria-live="polite">
            <span className="jel-num">{String(active + 1).padStart(2, '0')}</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={c.title}
                initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                {c.title}
              </motion.p>
            </AnimatePresence>
          </div>

          <ol className="salon-rail" ref={rail}>
            {chapters.map((ch, i) => (
              <li key={ch.label} className={i === active ? 'on' : undefined}>
                <span className="lbl">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {ch.label}
                </span>
                <span className="bar" aria-hidden><i /></span>
              </li>
            ))}
          </ol>

          <div className="salon-stats">
            {salon.stats.map((s) => (
              <div key={s.l}>
                <b>{s.n}</b>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="scl-brand">
          <img className="scl-seal" src={salon.brand.seal} alt={`${salon.brand.name} seal`} loading="lazy" decoding="async" />
          <div className="scl-copy">
            <p className="scl-name">{salon.brand.name}</p>
            <p className="scl-since">{salon.brand.since}</p>
            <p className="scl-line">{salon.brand.line}</p>
          </div>
          <div className="scl-facts">
            {salon.brand.facts.map((f) => (
              <div key={f.n}>
                <b>{f.n}</b>
                <span>{f.l}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <Reveal className="jel-foot">
        <span className="jel-meta">{salon.meta}</span>
        <div className="jel-tags">
          {salon.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
