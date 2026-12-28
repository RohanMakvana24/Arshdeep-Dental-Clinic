'use client';

import { useState } from 'react';
import { EMERGENCY_ITEMS, FAQ_ITEMS, IMAGES } from '@/lib/mintbloom-data';

export default function FaqAndSosSection() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <>
      <section id="faq" className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap faq__in">
          <div className="faq__head">
            <svg className="faq-chat" viewBox="0 0 360 200" aria-hidden="true">
              <g className="chat-q">
                <path
                  d="M32 18h150a22 22 0 0 1 22 22v20a22 22 0 0 1-22 22H44l-16 12 4-13a22 22 0 0 1-12-21V40a22 22 0 0 1 22-22Z"
                  style={{ fill: 'var(--paper)', stroke: 'var(--line)' }}
                  strokeWidth="1.5"
                />
                <circle cx="52" cy="50" r="16" style={{ fill: 'var(--coral)' }} />
                <path
                  d="M47 45.5a5.3 5.3 0 1 1 7.6 4.8c-1.6.8-2.6 1.8-2.6 3.6"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <circle cx="52" cy="58.6" r="1.7" fill="#fff" />
                <rect x="78" y="40" width="98" height="8" rx="4" style={{ fill: 'var(--line)' }} />
                <rect x="78" y="54" width="66" height="8" rx="4" style={{ fill: 'var(--line)' }} />
              </g>
              <g className="chat-type">
                <rect x="248" y="104" width="84" height="38" rx="19" style={{ fill: 'var(--mint)' }} />
                <circle className="chat-dot" cx="274" cy="123" r="4.5" style={{ fill: 'var(--accent-ink)' }} />
                <circle className="chat-dot" cx="290" cy="123" r="4.5" style={{ fill: 'var(--accent-ink)' }} />
                <circle className="chat-dot" cx="306" cy="123" r="4.5" style={{ fill: 'var(--accent-ink)' }} />
              </g>
              <g className="chat-a">
                <path
                  d="M150 98h166a22 22 0 0 1 22 22v24a22 22 0 0 1-12 19.6l4 14.4-17-12H150a22 22 0 0 1-22-22v-24a22 22 0 0 1 22-22Z"
                  style={{ fill: 'var(--teal)' }}
                />
                <circle cx="160" cy="131" r="14" style={{ fill: 'var(--hi)' }} />
                <path
                  d="m153.5 131.5 4.5 4.3 8.5-9"
                  fill="none"
                  style={{ stroke: 'var(--teal)' }}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect
                  className="chat-line"
                  x="186"
                  y="118"
                  width="128"
                  height="8"
                  rx="4"
                  style={{ fill: 'var(--on-teal)' }}
                  opacity=".85"
                />
                <rect
                  className="chat-line"
                  x="186"
                  y="132"
                  width="104"
                  height="8"
                  rx="4"
                  style={{ fill: 'var(--on-teal)' }}
                  opacity=".55"
                />
                <rect
                  className="chat-line"
                  x="186"
                  y="146"
                  width="72"
                  height="8"
                  rx="4"
                  style={{ fill: 'var(--on-teal)' }}
                  opacity=".35"
                />
              </g>
              <text className="chat-qm chat-qm--1" x="222" y="40" style={{ fill: 'var(--coral)' }}>
                ?
              </text>
              <text className="chat-qm chat-qm--2" x="12" y="150" style={{ fill: 'var(--accent-ink)' }}>
                ?
              </text>
              <use
                className="chat-spark"
                href="#i-spark"
                x="96"
                y="150"
                width="18"
                height="18"
                style={{ color: 'var(--butter)' }}
              />
            </svg>
            <p className="eyebrow">FAQ</p>
            <h2 className="h2" data-split>
              Questions, <em>answered</em>
            </h2>
            <p className="lead" data-reveal>
              Can&apos;t find yours? The front desk replies within the hour during opening times.
            </p>
            <div className="faq__row" data-reveal>
              <a className="ask" href="#book">
                <img
                  src={IMAGES.portraitLena}
                  alt=""
                  width="56"
                  height="56"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: 'center 15%' }}
                />
                <span>
                  <b>Still unsure? Ask Ana</b>
                  <span>Front desk, replies within the hour</span>
                </span>
              </a>
            </div>
          </div>

          <div className="faq__list" data-acc data-reveal="stagger">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className={`qa${isOpen ? ' is-open' : ''}`}>
                  <button
                    className="qa__btn"
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="qa__ic" aria-hidden="true">
                      <svg>
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                  <div className="qa__panel">
                    <div>
                      <p className="qa__a">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="band" data-relief aria-hidden="true">
          <svg />
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap sos__in" data-reveal>
          <div className="sos__main">
            <h2 className="sos__title">Toothache tonight? We keep slots open every morning.</h2>
            <div className="sos__side">
              <span className="sos__call" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path
                    className="sos__wave sos__wave--1"
                    d="M15 7.2a2.6 2.6 0 0 1 1.9 1.9"
                    fill="none"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    className="sos__wave sos__wave--2"
                    d="M15 3.6a6.2 6.2 0 0 1 5.5 5.5"
                    fill="none"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    className="sos__handset"
                    d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z"
                  />
                </svg>
              </span>
              <a className="sos__phone" href="tel:+15550192299">
                (555) 019-2299
              </a>
            </div>
            <a className="btn" href="tel:+15550192299">
              Call now
              <span className="btn__ic">
                <svg aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </span>
            </a>
          </div>
          <ul className="sos__list">
            {EMERGENCY_ITEMS.map((em) => (
              <li key={em.title}>
                <span className="sos__ic">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                <span>
                  <b>{em.title}</b>
                  <small>{em.sub}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
