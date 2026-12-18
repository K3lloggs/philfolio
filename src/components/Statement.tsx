import Reveal from './Reveal'
import CountUp from './CountUp'
import { STAGGER } from '../lib/motion'
import { stats } from '../lib/content'

export default function Statement() {
  return (
    <section>
      <div className="stats">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * STAGGER}>
            <div className="n">
              {s.display ? (
                <em>{s.display}</em>
              ) : (
                <em>
                  <CountUp
                    value={s.value}
                    prefix={s.prefix}
                    suffix={s.suffix}
                    decimals={s.decimals}
                  />
                </em>
              )}
            </div>
            <div className="l">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
