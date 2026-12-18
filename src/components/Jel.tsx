import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion'
import Reveal from './Reveal'
import Parallax from './Parallax'
import { EASE, VIEWPORT } from '../lib/motion'
import { jel } from '../lib/content'

// Masked entrance, same language as the Work cards.
const settle: Variants = {
  hidden: { scale: 1.04, opacity: 0.4 },
  show: { scale: 1, opacity: 1, transition: { duration: 1.1, ease: EASE } },
}

export default function Jel() {
  const vid = useRef<HTMLVideoElement>(null)
  const rail = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const chapters = jel.chapters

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

  // Chapter rail follows the video frame by frame.
  useEffect(() => {
    const el = vid.current
    const list = rail.current
    if (!el || !list) return
    let raf = 0
    let last = -1
    const tick = () => {
      const t = el.currentTime
      const dur = el.duration || jel.duration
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
    <section id="jel">
      <div className="svc-head">
        <Parallax amount={26}>
          <Reveal>
            <p className="kicker">{jel.kicker}</p>
            <h2>
              {jel.lead}
              <em>{jel.accent}</em>
            </h2>
          </Reveal>
        </Parallax>
        <Reveal delay={0.1}>
          <p className="jel-tagline">{jel.tagline}</p>
          <p>{jel.body}</p>
        </Reveal>
      </div>

      <motion.div className="jel-stage" initial="hidden" whileInView="show" viewport={VIEWPORT}>
        <motion.div className="jel-screen" variants={settle}>
          <video
            ref={vid}
            src={jel.video}
            poster={jel.poster}
            muted
            autoPlay={!reduced}
            loop
            playsInline
            preload="auto"
            aria-label="Jake Effective Land product demo"
          />
        </motion.div>

        <div className="jel-caption" aria-live="polite">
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
          <span className="jel-count">
            {String(active + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}
          </span>
        </div>

        <ol className="jel-rail" ref={rail}>
          {chapters.map((ch, i) => (
            <li key={ch.label} className={i === active ? 'on' : undefined}>
              <span className="bar" aria-hidden><i /></span>
              <span className="lbl">{ch.label}</span>
            </li>
          ))}
        </ol>
      </motion.div>

      <Reveal className="jel-foot">
        <span className="jel-meta">{jel.meta}</span>
        <div className="jel-tags">
          {jel.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
