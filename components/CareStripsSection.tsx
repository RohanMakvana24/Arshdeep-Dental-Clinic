'use client';

import type { CSSProperties } from 'react';
import { useState } from 'react';
import { CARE_STRIPS } from '@/lib/mintbloom-data';

export default function CareStripsSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="care" className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="shead">
          <div className="shead__main">
            <p className="eyebrow">Who we treat</p>
            <h2 className="h2" data-split>
              Care shaped around <em>who&apos;s</em> in the chair
            </h2>
          </div>
          <div className="shead__side">
            <p className="lead" data-reveal>
              Shorter visits for kids, slower ones for anxious patients, and extra time for anyone
              who wants every step explained.
            </p>
          </div>
        </div>

        <ul className="strips" data-strips data-reveal="rise">
          {CARE_STRIPS.map((strip, idx) => {
            const isOpen = active === idx;
            return (
              <li
                key={strip.key}
                className={`strip${isOpen ? ' is-open' : ''}`}
                style={{ '--tone': strip.tone } as CSSProperties}
                onMouseEnter={() => setActive(idx)}
              >
                <img
                  src={strip.img}
                  alt={strip.alt}
                  width="1100"
                  height="900"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={strip.imgPosition ? { objectPosition: strip.imgPosition } : undefined}
                />
                <button
                  className="strip__btn"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActive(idx)}
                >
                  <span className="sr">{strip.name}</span>
                </button>
                <span className="strip__label" aria-hidden="true">
                  {strip.label}
                </span>
                <span className="strip__age">{strip.age}</span>
                <div className="strip__body">
                  <h3 className="strip__name">{strip.name}</h3>
                  <p>{strip.desc}</p>
                  <ul className="strip__chips">
                    {strip.chips.map((chip) => (
                      <li key={chip}>{chip}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
