import type { CSSProperties } from 'react';
import { REVIEWS_COL_DOWN, REVIEWS_COL_UP, type ReviewItem } from '@/lib/mintbloom-data';

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <li className={`rcard${review.highlight ? ' rcard--hi' : ''}`}>
      <p className="rcard__stars" aria-label="5 stars">
        ★★★★★
      </p>
      <p>{review.text}</p>
      <p className="rcard__who">
        <span
          className="rcard__av"
          style={review.tone ? ({ '--tone': review.tone } as CSSProperties) : undefined}
        >
          {review.initial}
        </span>
        <span>
          <b>{review.name}</b>
          {review.treatment}
        </span>
      </p>
    </li>
  );
}

export default function ReviewsSection() {
  return (
    <section id="reviews" className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap rev__in">
        <div className="rev__copy">
          <p className="eyebrow">Reviews</p>
          <h2 className="h2" data-split>
            Patients who stopped <em>dreading</em> the dentist
          </h2>
          <div className="score" data-reveal>
            <b>4.9</b>
            <div>
              <div className="stars" aria-label="5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} aria-hidden="true">
                    <use href="#i-star" />
                  </svg>
                ))}
              </div>
              <span>1,240 reviews on Google</span>
            </div>
          </div>
          <a className="btn btn--ghost" href="#book">
            Book your first visit
            <span className="btn__ic">
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </span>
          </a>
        </div>

        <div className="rev__cols">
          <div className="vcol" data-vmarquee="up" data-speed="40">
            <ul className="vlist">
              {REVIEWS_COL_UP.map((r) => (
                <ReviewCard key={r.name} review={r} />
              ))}
            </ul>
          </div>
          <div className="vcol" data-vmarquee="down" data-speed="48">
            <ul className="vlist">
              {REVIEWS_COL_DOWN.map((r) => (
                <ReviewCard key={r.name} review={r} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
