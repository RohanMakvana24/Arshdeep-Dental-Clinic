import { IMAGES } from '@/lib/mintbloom-data';

export default function TrustAndSay() {
  return (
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
    </section>
  );
}
