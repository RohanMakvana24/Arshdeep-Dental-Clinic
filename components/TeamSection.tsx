import type { CSSProperties } from 'react';
import DentistLanyard from './DentistLanyard';
import { TEAM_MEMBERS } from '@/lib/mintbloom-data';

function BadgeIllustratedPortrait({
  initials,
  accentNote,
  tone,
}: {
  initials: string;
  accentNote: string;
  tone: string;
}) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'grid',
        placeItems: 'center',
        alignContent: 'center',
        gap: '10px',
        background: `radial-gradient(circle at 30% 25%, #fff 0%, ${tone} 78%)`,
        color: 'var(--ink)',
        position: 'relative',
      }}
    >
      <div
        style={{
          width: '84px',
          height: '84px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.78)',
          border: '2px solid rgba(16,35,46,0.1)',
          display: 'grid',
          placeItems: 'center',
          fontSize: '30px',
          fontWeight: 700,
          letterSpacing: '-0.04em',
          color: 'var(--teal)',
          boxShadow: '0 10px 24px -14px rgba(16,35,46,0.35)',
        }}
      >
        {initials}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', opacity: 0.72 }}>
        <svg width="14" height="16" aria-hidden="true" style={{ color: 'var(--teal)' }}>
          <use href="#i-tooth" />
        </svg>
        <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.01em' }}>
          {accentNote}
        </span>
      </div>
    </div>
  );
}

export default function TeamSection() {
  return (
    <section id="team" className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="shead">
          <div className="shead__main">
            <p className="eyebrow">Dentists</p>
            <h2 className="h2" data-split>
              Four dentists who&apos;ll <em>know you</em> by name
            </h2>
          </div>
          <div className="shead__side">
            <p className="lead" data-reveal>
              You see the same faces every visit, and your dentist remembers your history, not just
              your file.
            </p>
          </div>
        </div>

        <div className="rope" data-rope aria-hidden="true">
          <svg>
            <defs>
              <linearGradient id="brush-rose" x2="0" y2="1">
                <stop stopColor="#f39bb8" />
                <stop offset=".38" stopColor="#bc2457" />
                <stop offset="1" stopColor="#76062e" />
              </linearGradient>
            </defs>
            <g fill="none" strokeLinecap="round">
              <path data-paste stroke="#e4afc0" strokeWidth="18" pathLength="1" />
              <path data-paste stroke="white" strokeWidth="15" pathLength="1" />
              <path data-paste stroke="url(#brush-rose)" strokeWidth="6" pathLength="1" />
              <path data-foam stroke="#f9e6ee" strokeWidth="19" pathLength="1" />
              <path data-foam stroke="white" strokeWidth="13" pathLength="1" />
            </g>
            <g data-bubbles fill="white" stroke="#ebc3d1">
              {Array.from({ length: 90 }, (_, i) => (
                <circle key={i} style={{ display: "none" }} r={3 + (i * 7) % 6} />
              ))}
            </g>
            <g data-tube transform="translate(-300 0)">
              <g transform="rotate(18)">
                <path d="M-24 -10H0V10H-24Z" fill="white" stroke="#d4a0b2" />
                <path d="M-145 -24L-40 -19L-18 -9V9L-40 19L-145 24Z" fill="url(#brush-rose)" />
                <path d="M-140 -17L-48 -13" stroke="white" strokeWidth="4" opacity=".55" />
                <path d="M-135 -24V24M-129 -24V24" stroke="#fae2ea" strokeWidth="3" />
                <use href="#i-tooth" x="-87" y="-11" width="18" height="22" color="white" />
              </g>
            </g>
            <g data-brush transform="translate(-300 0)">
              <g transform="rotate(-12)">
                <path d="M-22 -20V0H22V-20" fill="white" stroke="#d3a2b4" />
                <path d="M-17 -19V0M-9 -19V0M0 -19V0M9 -19V0M17 -19V0" stroke="#edaac0" strokeWidth="4" />
                <path d="M-22 -29H46Q66 -29 78 -36L160 -40Q182 -40 178 -23Q176 -16 160 -17L80 -19L45 -16H-22Q-34 -22 -22 -29" fill="url(#brush-rose)" />
                <path d="M89 -30L159 -33" stroke="white" opacity=".7" strokeLinecap="round" strokeWidth="4" />
              </g>
            </g>
          </svg>
        </div>

        <ul className="badges">
          {TEAM_MEMBERS.map((member) => (
            <li
              key={member.id}
              className={`badge badge--${member.variant}`}
              style={{ '--tone': member.tone, '--lan': member.lan } as CSSProperties}
            >
              <DentistLanyard member={member} />
              <div className="badge__body">
                <svg className="badge__clasp" viewBox="0 0 30 46" aria-hidden="true">
                  <use href="#i-clasp" />
                </svg>
                <div className="badge__card">
                  <div className="badge__band">
                    <span className="badge__org">
                      <svg aria-hidden="true">
                        <use href="#i-tooth" />
                      </svg>
                      Arshdeep Dental
                    </span>
                    <span className="badge__kind">{member.kind}</span>
                  </div>
                  <figure className="badge__photo">
                    {member.img ? (
                      <img
                        src={member.img}
                        alt={member.alt}
                        width="600"
                        height="645"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        style={{
                          objectPosition: 'center 16%',
                          transform: 'scale(1.16)',
                          transformOrigin: 'center 14%',
                        }}
                      />
                    ) : (
                      <BadgeIllustratedPortrait
                        initials={member.initials}
                        accentNote={member.accentNote}
                        tone={member.tone}
                      />
                    )}
                    <span className="badge__holo" title="Verified dentist">
                      <svg aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                    </span>
                  </figure>
                  <h3 className="badge__name">{member.name}</h3>
                  <p className="badge__role">{member.role}</p>
                  <ul className="badge__langs">
                    {member.langs.map((lang) => (
                      <li key={lang}>{lang}</li>
                    ))}
                  </ul>
                  <div className="badge__foot" aria-hidden="true">
                    <span className="badge__code" />
                    <span className="badge__id mono">{member.id}</span>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
