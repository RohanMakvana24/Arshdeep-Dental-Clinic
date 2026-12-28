'use client';

import type { CSSProperties } from 'react';
import { useState } from 'react';
import { IMAGES } from '@/lib/mintbloom-data';

const SHADES = [
  { color: '#e6cf9c' },
  { color: '#ead7a9', tag: 'A3 · before' },
  { color: '#eedfb8' },
  { color: '#f1e5c5' },
  { color: '#f4ebd3' },
  { color: '#f7f1e0' },
  { color: '#fbf8ef', tag: 'B1 · after' },
  { color: '#fff' },
];

export default function WhiteningSection() {
  const [pos, setPos] = useState(50);
  const activeShade = Math.min(
    SHADES.length - 1,
    Math.max(0, Math.round(((100 - pos) / 100) * (SHADES.length - 1)))
  );

  return (
    <section id="whitening" className="sec">
      <div className="wrap ba__in">
        <div className="ba__copy">
          <p className="eyebrow">Whitening preview</p>
          <h2 className="h2" data-split>
            Drag to see <em>eight shades</em> brighter
          </h2>
          <p className="lead" data-reveal>
            One relaxed hour in the chair, no sensitivity tricks, and a custom tray to keep your new
            shade at home.
          </p>
          <div className="shade" data-reveal>
            <ol className="shade__bar" aria-label="Shade guide from darker to lighter">
              {SHADES.map((s, idx) => (
                <li
                  key={s.color}
                  className={idx === activeShade ? 'is-on' : undefined}
                  data-tag={s.tag}
                  style={{ '--c': s.color } as CSSProperties}
                />
              ))}
            </ol>
            <p className="shade__note">
              Simulated preview on a studio photo. Results vary from person to person.
            </p>
          </div>
          <a className="btn" href="#book">
            Plan my whitening
            <span className="btn__ic">
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
        </div>

        <div
          className="compare"
          data-compare
          data-open
          style={{ '--pos': `${pos}%` } as CSSProperties}
        >
          <img
            className="compare__before"
            src={IMAGES.whiteningSmile}
            alt="Smile before whitening, simulated"
            width="1400"
            height="1120"
            loading="lazy"
            referrerPolicy="no-referrer"
            style={{ objectPosition: 'center 25%' }}
          />
          <img
            className="compare__after"
            src={IMAGES.whiteningSmile}
            alt="Smile after whitening"
            width="1400"
            height="1120"
            loading="lazy"
            referrerPolicy="no-referrer"
            style={{ objectPosition: 'center 25%' }}
          />
          <span className="compare__line" aria-hidden="true">
            <span className="compare__knob">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 6 3 10l4 4M13 6l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
          <span className="compare__lab compare__lab--b" aria-hidden="true">
            Before
          </span>
          <span className="compare__lab compare__lab--a" aria-hidden="true">
            After
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Compare before and after whitening"
          />
        </div>
      </div>
      <div className="band" data-walker aria-hidden="true">
        <svg />
      </div>
    </section>
  );
}
