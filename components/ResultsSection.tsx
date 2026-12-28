import type { CSSProperties } from 'react';
import { WAIT_CHART_HEIGHTS } from '@/lib/mintbloom-data';

export default function ResultsSection() {
  return (
    <section className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="shead">
          <div className="shead__main">
            <p className="eyebrow">Results</p>
            <h2 className="h2" data-split>
              What patients tell us <em>after</em> a visit
            </h2>
          </div>
          <div className="shead__side">
            <p className="lead" data-reveal>
              Every patient gets a two-question survey after their appointment. We publish the
              answers every quarter.
            </p>
          </div>
        </div>

        <div className="bento" data-reveal="stagger">
          <article className="bx bx--rating tix-x">
            <div className="bx__head">
              <div className="stars" aria-label="5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} aria-hidden="true">
                    <use href="#i-star" />
                  </svg>
                ))}
              </div>
              <span className="stamp">Google verified</span>
            </div>
            <div>
              <p className="bx__big" data-count="4.9">
                4.9
              </p>
              <p className="bx__label">Average from 1,240 Google reviews</p>
            </div>
            <blockquote className="bx__quote">
              “The first dentist I have ever looked forward to.”
              <span>Marta, patient since 2023</span>
            </blockquote>
          </article>

          <article className="bx bx--ring">
            <div className="bx__top">
              <div>
                <span className="pill">On-time rate</span>
                <p className="bx__title">Seen on time</p>
              </div>
              <div className="ringbox" data-ring>
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <circle className="ring__bg" cx="60" cy="60" r="50" pathLength={100} />
                  <mask id="ring-m">
                    <circle
                      className="ring__m"
                      cx="60"
                      cy="60"
                      r="50"
                      pathLength={100}
                      style={{ '--v': 96 } as CSSProperties}
                    />
                  </mask>
                  <circle
                    className="ring__fg"
                    cx="60"
                    cy="60"
                    r="50"
                    pathLength={100}
                    mask="url(#ring-m)"
                  />
                </svg>
                <span>96%</span>
              </div>
            </div>
            <p className="bx__label perf">
              Patients called in within five minutes of their booked time.
            </p>
          </article>

          <article className="bx bx--count">
            <span className="punch" aria-hidden="true" />
            <div>
              <p className="bx__big" data-count="12480">
                12,480
              </p>
              <p className="bx__label">Smiles looked after since we opened in 2019</p>
            </div>
            <p className="emos" data-emos aria-hidden="true">
              <span className="emo" aria-hidden="true">
                <svg viewBox="0 0 120 130">
                  <use href="#e-smile" />
                </svg>
              </span>
              <span className="emo" aria-hidden="true">
                <svg viewBox="0 0 120 130">
                  <use href="#e-love" />
                </svg>
              </span>
              <span className="emo" aria-hidden="true">
                <svg viewBox="0 0 120 130">
                  <use href="#e-laugh" />
                </svg>
              </span>
              <span className="emo" aria-hidden="true">
                <svg viewBox="0 0 120 130">
                  <use href="#e-smile" />
                </svg>
              </span>
            </p>
          </article>

          <article className="bx bx--wait tix-y">
            <div className="wait__stat">
              <span className="pill pill--ink">Lounge</span>
              <p className="bx__big">
                <span data-count="7">7</span> min
              </p>
              <p className="bx__label">Average wait, down from 14 minutes in 2023</p>
            </div>
            <div className="wait__chart">
              <div className="spark" data-spark aria-hidden="true">
                {WAIT_CHART_HEIGHTS.map((h, i) => (
                  <i key={i} style={{ '--h': `${h}%` } as CSSProperties} />
                ))}
              </div>
              <p className="spark__lab">
                <span>Jan</span>
                <span>Dec</span>
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
