import { IMAGES, TRUST_ITEMS } from '@/lib/mintbloom-data';

export default function TrustAndSay() {
  return (
    <>
      <section className="trust" aria-label="Good to know">
        <div className="trust__row" data-marquee>
          <ul className="trust__track">
            {TRUST_ITEMS.map((item) => (
              <li key={item}>
                {item}
                <svg aria-hidden="true">
                  <use href="#i-spark" />
                </svg>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="say">
        <div className="wrap">
          <p className="say__text" data-ink>
            We opened Arshdeep Dental Clinic for people who{' '}
            <span className="pill-img">
              <img
                src={IMAGES.whiteningSmile}
                alt=""
                width="120"
                height="52"
                referrerPolicy="no-referrer"
                style={{ objectPosition: 'center 25%' }}
              />
            </span>{' '}
            dread the dentist. Every visit is unhurried, every price is written down, and every
            treatment{' '}
            <span className="pill-img">
              <img
                src={IMAGES.dentistCare}
                alt=""
                width="120"
                height="52"
                referrerPolicy="no-referrer"
              />
            </span>{' '}
            is explained before it begins.
          </p>
          <div className="say__foot" data-reveal>
            <div className="sign">
              <img
                src={IMAGES.portraitLena}
                alt="Dr. Lena Ortiz"
                width="54"
                height="54"
                referrerPolicy="no-referrer"
                style={{ objectPosition: 'center 15%' }}
              />
              <p>
                <b>Dr. Lena Ortiz</b>
                <span>Founder, since 2019</span>
              </p>
            </div>
            <a className="btn btn--ghost" href="#visit">
              How a first visit works
              <span className="btn__ic">
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </a>
          </div>
        </div>

        <div className="paste" data-paste aria-hidden="true">
          <svg viewBox="0 0 1440 250">
            <defs>
              <clipPath id="tube-shape">
                <path d="M44-30C110-36 170-40 214-41V41C170 40 110 36 44 30Z" />
              </clipPath>
            </defs>
            <path
              className="paste__l"
              pathLength={1}
              d="M-70 96C90 20 210 30 340 104S600 214 760 132 990 34 1120 118"
              strokeWidth="43"
              style={{ stroke: 'var(--ink)' }}
            />
            <path
              className="paste__l"
              pathLength={1}
              d="M-70 96C90 20 210 30 340 104S600 214 760 132 990 34 1120 118"
              strokeWidth="38"
              style={{ stroke: '#fff' }}
            />
            <path
              className="paste__l"
              pathLength={1}
              d="M-70 96C90 20 210 30 340 104S600 214 760 132 990 34 1120 118"
              strokeWidth="24"
              style={{ stroke: 'var(--hi)' }}
            />
            <path
              className="paste__l"
              pathLength={1}
              d="M-70 96C90 20 210 30 340 104S600 214 760 132 990 34 1120 118"
              strokeWidth="13"
              style={{ stroke: '#fff' }}
            />
            <path
              className="paste__l"
              pathLength={1}
              d="M-70 96C90 20 210 30 340 104S600 214 760 132 990 34 1120 118"
              strokeWidth="5"
              style={{ stroke: 'var(--coral)' }}
            />
            <g className="paste__tube">
              <g transform="rotate(-24)">
                <g className="paste__body">
                  <path
                    d="M44-30C110-36 170-40 214-41V41C170 40 110 36 44 30Z"
                    style={{ fill: 'var(--paper)' }}
                  />
                  <g clipPath="url(#tube-shape)">
                    <rect x="70" y="-45" width="112" height="90" style={{ fill: 'var(--teal)' }} />
                    <rect x="60" y="-45" width="5" height="90" style={{ fill: 'var(--coral)' }} />
                    <rect x="187" y="-45" width="5" height="90" style={{ fill: 'var(--coral)' }} />
                    <path
                      d="M44 18H214M44 24H214M44 30H214M44 36H214"
                      style={{ stroke: 'var(--ink)' }}
                      strokeWidth="1.4"
                      opacity=".22"
                    />
                    <path
                      d="M52-20C110-26 160-29 206-30"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="5"
                      strokeLinecap="round"
                      opacity=".55"
                    />
                  </g>
                  <path
                    className="paste__o"
                    d="M44-30C110-36 170-40 214-41V41C170 40 110 36 44 30Z"
                  />
                  <rect
                    x="214"
                    y="-43"
                    width="17"
                    height="86"
                    rx="3"
                    style={{ fill: 'var(--hi)' }}
                  />
                  <path
                    className="paste__o"
                    d="M220-36V36M225.5-36V36"
                    strokeWidth="1.6"
                    opacity=".5"
                  />
                  <rect className="paste__o" x="214" y="-43" width="17" height="86" rx="3" />
                  <use
                    href="#i-tooth"
                    x="80"
                    y="-10"
                    width="15"
                    height="18"
                    style={{ color: 'var(--hi)' }}
                  />
                  <text className="paste__label" x="99" y="5">
                    arshdeep
                  </text>
                </g>
                <path className="paste__o" d="M24-13 44-30V30L24 13Z" style={{ fill: 'var(--hi)' }} />
                <rect
                  className="paste__o"
                  x="12"
                  y="-14"
                  width="13"
                  height="28"
                  rx="3"
                  style={{ fill: 'var(--paper)' }}
                />
                <rect
                  className="paste__o"
                  x="0"
                  y="-9"
                  width="13"
                  height="18"
                  rx="3"
                  style={{ fill: 'var(--paper)' }}
                />
              </g>
            </g>
          </svg>
        </div>
      </section>
    </>
  );
}
