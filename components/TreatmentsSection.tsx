import type { CSSProperties } from 'react';
import { TREATMENTS } from '@/lib/mintbloom-data';

export default function TreatmentsSection() {
  return (
    <section id="treatments" className="treat">
      <div className="treat__pin">
        <div className="wrap shead" style={{ marginBottom: 0 }}>
          <div className="shead__main">
            <p className="eyebrow">Treatments</p>
            <h2 className="h2" data-split>
              Five treatments, <em>one</em> calm studio
            </h2>
          </div>
          <div className="shead__side">
            <p className="lead" data-reveal>
              Planned with you, priced in writing and done in the same rooms by the same team.
            </p>
            <div className="treat__meta" aria-hidden="true">
              <span className="treat__now">01</span>
              <span className="treat__bar">
                <i />
              </span>
              <span>05</span>
            </div>
          </div>
        </div>

        <div className="treat__track" data-htrack>
          {TREATMENTS.map((card) => (
            <article
              key={card.no}
              className="tcard"
              style={{ '--tone': card.tone } as CSSProperties}
            >
              <figure className="tcard__media">
                <img
                  src={card.img}
                  alt={card.alt}
                  width="900"
                  height="700"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={card.imgPosition ? { objectPosition: card.imgPosition } : undefined}
                />
                <span className="tcard__no">{card.no}</span>
                <span className="tcard__tag">{card.tag}</span>
              </figure>
              <div className="tcard__body">
                <h3 className="tcard__title">{card.title}</h3>
                <p className="tcard__text">{card.text}</p>
                <div className="tcard__foot">
                  <p className="tcard__price">
                    <small>{card.pricePrefix}</small>
                    {card.price}
                  </p>
                  <a
                    className="tcard__go"
                    href={card.ctaHref}
                    aria-label={`${card.ctaLabel}: ${card.title}`}
                  >
                    {card.ctaLabel}
                  </a>
                </div>
              </div>
            </article>
          ))}

          <article className="tcard tcard--cta">
            <h3>
              Not sure what you <em>need?</em>
            </h3>
            <p>
              Start with a check-up. We&apos;ll scan, explain what we see and plan the rest
              together, with every price in writing.
            </p>
            <a className="btn btn--plain" href="#book">
              Book a check-up
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
