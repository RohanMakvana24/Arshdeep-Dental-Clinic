import { IMAGES } from '@/lib/mintbloom-data';
import ToothMascotSvg from './ToothMascotSvg';

export default function HeroSection() {
  return (
    <section className="hero" data-hero>
      <div className="hero__stage">
        <div className="hero__fx" data-fx aria-hidden="true">
          <div className="fx-item fx-rings" data-depth=".012" />
          <div className="fx-item fx-tooth" data-depth=".03" title="Say cheese!">
            <ToothMascotSvg idPrefix="fx" />
          </div>
          <div className="fx-item fx-brush" data-depth=".045">
            <div className="fx-brush__in">
              <svg viewBox="0 0 220 70">
                <defs>
                  <pattern id="fx-bristle" width="5" height="20" patternUnits="userSpaceOnUse">
                    <rect width="5" height="20" className="fx-paper" />
                    <line
                      x1="2.5"
                      y1="0"
                      x2="2.5"
                      y2="20"
                      style={{ stroke: 'var(--accent-ink)' }}
                      strokeWidth="1.6"
                    />
                  </pattern>
                </defs>
                <rect className="fx-hi" x="6" y="38" width="138" height="15" rx="7.5" />
                <rect className="fx-o" x="6" y="38" width="138" height="15" rx="7.5" />
                <circle className="fx-inkf" cx="28" cy="45.5" r="2" />
                <circle className="fx-inkf" cx="40" cy="45.5" r="2" />
                <circle className="fx-inkf" cx="52" cy="45.5" r="2" />
                <rect className="fx-paper" x="138" y="35" width="66" height="20" rx="7" />
                <rect className="fx-o" x="138" y="35" width="66" height="20" rx="7" />
                <rect x="150" y="13" width="48" height="22" rx="3" fill="url(#fx-bristle)" />
                <rect className="fx-o" x="150" y="13" width="48" height="22" rx="3" />
                <g className="fx-paste">
                  <path
                    className="fx-paper"
                    d="M147 14C144 6 152 1 159 4c2-7 13-8 16-1 4-6 14-4 15 3 7-1 11 5 8 10Z"
                  />
                  <path
                    d="M151 11c4-3 8-2 10-5M165 3c4-1 7 1 9 3M179 5c4-2 8 0 10 3"
                    fill="none"
                    style={{ stroke: 'var(--hi)' }}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M152 13.5c6-3 13-1 20-3s15 1 22 2"
                    fill="none"
                    style={{ stroke: 'var(--coral)' }}
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    className="fx-o"
                    d="M147 14C144 6 152 1 159 4c2-7 13-8 16-1 4-6 14-4 15 3 7-1 11 5 8 10Z"
                  />
                  <path className="fx-o" d="M171 -3c-1-6 5-9 9-6" />
                </g>
              </svg>
            </div>
          </div>
          <div className="fx-item fx-ticket" data-depth=".035">
            <div className="fx-ticket__in">
              <span>Next check-up</span>
              <b>in 6 months</b>
            </div>
          </div>
          <div className="fx-item fx-spark fx-spark--1" data-depth=".06">
            <svg viewBox="0 0 40 40">
              <use href="#i-spark" />
            </svg>
          </div>
          <div className="fx-item fx-spark fx-spark--2" data-depth=".07">
            <svg viewBox="0 0 40 40">
              <use href="#i-spark" />
            </svg>
          </div>
          <div className="fx-item fx-spark fx-spark--3" data-depth=".05">
            <svg viewBox="0 0 40 40">
              <use href="#i-spark" />
            </svg>
          </div>
        </div>

        <div className="wrap hero__top">
          <h1 className="hero__title">
            Gentle care for <em>every</em> kind of smile
          </h1>
          <div className="hero__sub">
            <p className="lead">
              Same-week appointments, a 3D scan you can see on screen, and a written price before
              anything starts.
            </p>
            <div className="hero__btns">
              <a className="btn" href="#book">
                Book a visit
                <span className="btn__ic">
                  <svg aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </span>
              </a>
              <a className="btn btn--ghost btn--plain" href="#treatments">
                See treatments
              </a>
            </div>
          </div>
        </div>

        <div className="hero__deck">
          <div className="arch-slot" aria-hidden="true" />
          <div className="chip chip--a" data-chip="-1">
            <div className="chip__in" data-depth="-.02">
              <span className="chip__avs">
                <img
                  src={IMAGES.portraitLena}
                  alt=""
                  width="30"
                  height="30"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: 'center 18%' }}
                />
                <img
                  src={IMAGES.portraitSamuel}
                  alt=""
                  width="30"
                  height="30"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: 'center 18%' }}
                />
                <img
                  src={IMAGES.whiteningSmile}
                  alt=""
                  width="30"
                  height="30"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: 'center 22%' }}
                />
              </span>
              <span className="chip__score">4.9</span>
              <span className="chip__meta">
                <span className="chip__stars" aria-label="5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <svg key={i} aria-hidden="true">
                      <use href="#i-star" />
                    </svg>
                  ))}
                </span>
                <span>1,240 reviews</span>
              </span>
            </div>
          </div>

          <div className="chip chip--c" data-chip="1">
            <div className="chip__in" data-depth="-.024">
              <span className="chip__cal" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="16" rx="3" />
                  <path d="M8 3v4M16 3v4M3 10h18M9 15l2 2 4-4" />
                </svg>
              </span>
              <span className="chip__meta">
                <span className="chip__k">Next free slot</span>
                <b>Tue · 9:30</b>
              </span>
            </div>
          </div>

          <figure className="side side--l2" data-chip="-1.1">
            <div className="side__in" data-depth=".022">
              <img
                src={IMAGES.portraitLena}
                alt="Dr. Lena Ortiz smiling warmly"
                width="250"
                height="330"
                referrerPolicy="no-referrer"
                style={{ objectPosition: 'center 15%' }}
              />
            </div>
          </figure>
          <figure className="side side--l1" data-chip="-.6">
            <div className="side__in" data-depth=".012">
              <img
                src={IMAGES.dentistCare}
                alt="Dentist talking with a patient"
                width="300"
                height="420"
                referrerPolicy="no-referrer"
              />
              <span className="side__tag">3D scan, no goop</span>
            </div>
          </figure>
          <figure className="side side--r1" data-chip=".6">
            <div className="side__in" data-depth=".012">
              <img
                src={IMAGES.whiteningSmile}
                alt="Smiling woman in a white knit sweater"
                width="300"
                height="420"
                referrerPolicy="no-referrer"
                style={{ objectPosition: 'center 25%' }}
              />
              <span className="side__tag">Whiter in one visit</span>
            </div>
          </figure>
          <figure className="side side--r2" data-chip="1.1">
            <div className="side__in" data-depth=".022">
              <img
                src={IMAGES.happyKids}
                alt="Smiling child holding a pastel toothbrush"
                width="250"
                height="330"
                referrerPolicy="no-referrer"
              />
            </div>
          </figure>
        </div>

        <div className="arch">
          <img
            src={IMAGES.heroRoom}
            alt="Bright, modern treatment room with a dental chair"
            width="2000"
            height="1333"
            fetchPriority="high"
            referrerPolicy="no-referrer"
          />
          <div className="arch__veil" aria-hidden="true" />
          <div className="arch__text">
            <h2 className="arch__title">
              Unhurried visits. Clear prices. <em>Nothing</em> done without your yes.
            </h2>
            <p className="arch__lead">
              Every appointment starts with a conversation and ends with a written plan you can take
              home and think about.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
