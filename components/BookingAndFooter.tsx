'use client';

import { useEffect, useState } from 'react';
import { BOOKING_TIMES, IMAGES } from '@/lib/mintbloom-data';
import ToothMascotSvg from './ToothMascotSvg';

interface DayOption {
  iso: string;
  weekday: string;
  dayNum: string;
  month: string;
  fullLabel: string;
}

function generateUpcomingDays(): DayOption[] {
  const days: DayOption[] = [];
  const d = new Date();
  const shortDay = new Intl.DateTimeFormat('en', { weekday: 'short' });
  const shortMonth = new Intl.DateTimeFormat('en', { month: 'short' });
  const longFmt = new Intl.DateTimeFormat('en', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  while (days.length < 5) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) continue; // skip Sundays
    days.push({
      iso: d.toISOString().slice(0, 10),
      weekday: shortDay.format(d),
      dayNum: String(d.getDate()),
      month: shortMonth.format(d),
      fullLabel: longFmt.format(d),
    });
  }
  return days;
}

export default function BookingAndFooter() {
  const [days, setDays] = useState<DayOption[]>([]);
  const [selectedDay, setSelectedDay] = useState<DayOption | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setDays(generateUpcomingDays());
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const canSubmit = Boolean(selectedDay && selectedTime);

  const handleRequest = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!canSubmit) return;
    setConfirmed(true);
    try {
      localStorage.setItem(
        'mintbloom-last-booking',
        JSON.stringify({
          day: selectedDay?.fullLabel,
          time: selectedTime,
        })
      );
    } catch {
      // ignore storage errors
    }
  };

  return (
    <>
      <section id="book" className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap book__in">
          <div className="visitcard" data-open>
            <img
              src={IMAGES.heroRoom}
              alt="Quiet consultation room with a dental chair and natural light"
              width="1400"
              height="1100"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <h2 className="visitcard__title">
              Come in for a check-up and a <em>cup of tea</em>
            </h2>
            <dl>
              <div>
                <dt>Studio</dt>
                <dd>
                  218 Linden Avenue
                  <br />
                  Springfield, ST 01020
                </dd>
              </div>
              <div>
                <dt>Open</dt>
                <dd>
                  Mon–Fri, 8:00–20:00
                  <br />
                  Saturday, 9:00–15:00
                </dd>
              </div>
              <div>
                <dt>Call</dt>
                <dd>
                  <a href="tel:+15550192233">(555) 019-2233</a>
                </dd>
              </div>
              <div>
                <dt>Parking</dt>
                <dd>
                  Free, right outside
                  <br />
                  Step-free entrance
                </dd>
              </div>
            </dl>
          </div>

          <div className="booker" data-book data-reveal>
            <h2 className="booker__title">Pick a time that suits you</h2>

            <div>
              <p className="booker__lab" id="lab-day">
                Day
              </p>
              <div className="book__days" role="group" aria-labelledby="lab-day">
                {days.map((d) => {
                  const pressed = selectedDay?.iso === d.iso;
                  return (
                    <button
                      key={d.iso}
                      type="button"
                      className="book__day"
                      aria-pressed={pressed}
                      onClick={() => {
                        setSelectedDay(d);
                        setConfirmed(false);
                      }}
                    >
                      <span>{d.weekday}</span>
                      <b>{d.dayNum}</b>
                      <small>{d.month}</small>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="booker__lab" id="lab-time">
                Time
              </p>
              <div className="book__times" role="group" aria-labelledby="lab-time">
                {BOOKING_TIMES.map((t) => (
                  <button
                    key={t}
                    className="book__time"
                    type="button"
                    aria-pressed={selectedTime === t}
                    onClick={() => {
                      setSelectedTime(t);
                      setConfirmed(false);
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="booker__foot">
              <p>
                <span className="book__sum" aria-live="polite">
                  {confirmed && selectedDay
                    ? `Slot requested: ${selectedDay.fullLabel} at ${selectedTime}`
                    : selectedDay && selectedTime
                      ? `${selectedDay.fullLabel} · ${selectedTime}`
                      : selectedDay
                        ? `${selectedDay.fullLabel} · pick a time`
                        : selectedTime
                          ? `${selectedTime} · pick a day`
                          : 'Pick a day and a time'}
                </span>
                <small>
                  {confirmed
                    ? 'Thank you — our front desk will confirm by text within the hour.'
                    : 'We confirm by text within the hour.'}
                </small>
              </p>
              <button
                type="button"
                className="btn book__go"
                disabled={!canSubmit}
                aria-disabled={!canSubmit}
                onClick={handleRequest}
                style={{ opacity: canSubmit ? 1 : 0.48, cursor: canSubmit ? 'pointer' : 'not-allowed' }}
              >
                {confirmed ? 'Requested!' : 'Request this slot'}
                <span className="btn__ic">
                  <svg aria-hidden="true">
                    <use href={confirmed ? '#i-check' : '#i-arrow'} />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap">
          <div className="fx-tooth foot__tooth" data-mascot aria-hidden="true">
            <ToothMascotSvg idPrefix="ft" />
          </div>
          <h2 className="foot__big">
            Ready when your <em>smile</em> is.
          </h2>
          <div className="foot__row">
            <a className="spin" href="#book" aria-label="Book a visit">
              <svg className="spin__ring" viewBox="0 0 136 136" aria-hidden="true">
                <path
                  id="spin-path"
                  d="M68 12a56 56 0 1 1 0 112a56 56 0 1 1 0-112"
                  fill="none"
                />
                <text>
                  <textPath href="#spin-path" textLength="345" lengthAdjust="spacing">
                    Book · Smile · Repeat · Book · Smile · Repeat ·
                  </textPath>
                </text>
              </svg>
              <span className="spin__core">
                <svg aria-hidden="true">
                  <use href="#i-tooth" />
                </svg>
              </span>
            </a>
            <nav className="foot__cols" aria-label="Footer">
              <div>
                <h3>Treatments</h3>
                <ul>
                  <li>
                    <a href="#treatments">Check-ups</a>
                  </li>
                  <li>
                    <a href="#whitening">Whitening</a>
                  </li>
                  <li>
                    <a href="#treatments">Aligners</a>
                  </li>
                </ul>
              </div>
              <div>
                <h3>Clinic</h3>
                <ul>
                  <li>
                    <a href="#team">Dentists</a>
                  </li>
                  <li>
                    <a href="#visit">First visit</a>
                  </li>
                  <li>
                    <a href="#book">Book</a>
                  </li>
                </ul>
              </div>
              <div>
                <h3>Patients</h3>
                <ul>
                  <li>
                    <a href="#pricing">Membership</a>
                  </li>
                  <li>
                    <a href="#faq">FAQ</a>
                  </li>
                  <li>
                    <a href="tel:+15550192299">Emergencies</a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
          <div className="foot__base">
            <span>© 2026 Arshdeep Dental Clinic</span>
            <p>
              <a href="#top">Privacy</a>
              <a href="#top">Terms</a>
              <a href="#top">Accessibility</a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
