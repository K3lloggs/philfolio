import { useEffect, useRef } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import Reveal from './Reveal'
import Parallax from './Parallax'
import { EASE, VIEWPORT } from '../lib/motion'
import { jel } from '../lib/content'

// Same masked entrance as the Work cards: media settles while a shade wipes open.
const settle: Variants = {
  hidden: { scale: 1.06 },
  show: { scale: 1, transition: { duration: 0.9, ease: EASE } },
}
const wipe: Variants = {
  hidden: { scaleY: 1 },
  show: { scaleY: 0, transition: { duration: 0.9, ease: EASE } },
}

export default function Jel() {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion()

  // Wakes in view, sleeps out of view; held on the poster under reduced motion.
  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()),
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduced])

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

      <motion.div className="jel-frame" initial="hidden" whileInView="show" viewport={VIEWPORT}>
        <motion.div className="jel-media" variants={settle}>
          <video
            ref={ref}
            src={jel.video}
            poster={jel.poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Jake Effective Land product demo"
          />
        </motion.div>
        <motion.div className="jel-wipe" variants={wipe} aria-hidden />
      </motion.div>

      <Reveal className="jel-foot">
        <div className="jel-meta">
          <span>{jel.meta}</span>
          <span className="jel-steps">
            {jel.steps.map((s, i) => (
              <span key={s}>
                {i > 0 && <i aria-hidden>✱</i>}
                {s}
              </span>
            ))}
          </span>
        </div>
        <div className="jel-tags">
          {jel.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
