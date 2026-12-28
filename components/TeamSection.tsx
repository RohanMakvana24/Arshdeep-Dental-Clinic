import type { CSSProperties } from 'react';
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
          <svg />
        </div>

        <ul className="badges">
          {TEAM_MEMBERS.map((member) => (
            <li
              key={member.id}
              className={`badge badge--${member.variant}`}
              style={{ '--tone': member.tone, '--lan': member.lan } as CSSProperties}
            >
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
