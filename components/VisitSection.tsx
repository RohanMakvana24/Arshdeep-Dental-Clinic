import { VISIT_STEPS } from '@/lib/mintbloom-data';

export default function VisitSection() {
  return (
    <section id="visit" className="sec" style={{ paddingTop: 0 }} data-visit>
      <div className="wrap">
        <div className="shead">
          <div className="shead__main">
            <p className="eyebrow">Your first visit</p>
            <h2 className="h2" data-split>
              From hello to a <em>clear plan</em> in one hour
            </h2>
          </div>
          <div className="shead__side">
            <p className="lead" data-reveal>
              No surprises and no pressure. You leave knowing what your teeth need, what it costs
              and what can wait.
            </p>
          </div>
        </div>

        <div className="visit__in">
          <div className="visit__media">
            {VISIT_STEPS.map((step, i) => (
              <figure key={step.title} className="visit__img">
                <img
                  src={step.img}
                  alt={step.alt}
                  width="1200"
                  height="1400"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={i >= 2 ? { objectPosition: 'center 25%' } : undefined}
                />
              </figure>
            ))}
            <div className="ruler" aria-hidden="true">
              <span className="ruler__ticks" />
              <span className="ruler__fill" />
              <span className="ruler__thumb">0%</span>
            </div>
            <p className="visit__num" aria-hidden="true">
              <span className="visit__now">01</span>
              <small> / 04</small>
            </p>
          </div>

          <ol className="visit__steps">
            {VISIT_STEPS.map((step, i) => (
              <li key={step.title} className={`vstep${i === 0 ? ' is-on' : ''}`}>
                <span className="vstep__time">{step.time}</span>
                <h3 className="vstep__title">{step.title}</h3>
                <p>{step.desc}</p>
                <ul>
                  {step.checks.map((c) => (
                    <li key={c}>
                      <span className="tick">
                        <svg aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                      </span>
                      {c}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
