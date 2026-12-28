'use client';

import { useEffect, useState } from 'react';
import { BOOKING_TIMES, IMAGES } from '@/lib/mintbloom-data';
import Image from 'next/image';
import { ArrowUp, ArrowRight, CalendarDays, Clock, MapPin, Phone, Users } from 'lucide-react';

const clinicAddress = '32–33, Ambika Nagar Complex, Raiya Circle, Rajkot – 360007';
const directions = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(clinicAddress);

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
        <div className="foot__inner">
          <div className="foot__row">
            <div className="foot__invite">
              <h2>
                <svg viewBox="0 0 64 72" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M41 12C26 7 15 -4 6 10C-1 22 11 38 13 53C16 72 21 72 25 54C29 39 35 39 39 54C43 72 48 72 51 53C53 38 65 22 58 10C50 -3 38 7 23 12" />
                </svg>
                <span>Arshdeep <strong>Dental Clinic</strong></span>
              </h2>
              <p>Complete dental care with modern technology, experienced doctors and a patient-first approach.</p>
              <div className="foot__actions">
                <a href="tel:+918511111566" aria-label="Call the clinic"><Phone /></a>
                <a href={directions} aria-label="Get directions"><MapPin /></a>
                <a href="#team" aria-label="Meet our dentists"><Users /></a>
                <a href="#book" aria-label="Book a visit"><CalendarDays /></a>
              </div>
            </div>
            <nav className="foot__links" aria-label="Dental treatments">
              <h3>Treatments</h3>
              <a href="#treatments">Dental Implants</a>
              <a href="#treatments">Check-ups &amp; Cleaning</a>
              <a href="#treatments">Clear Aligners</a>
              <a href="#whitening">Teeth Whitening</a>
              <a href="#care">Kids’ Dentistry</a>
              <a href="#treatments">All Treatments</a>
            </nav>
            <nav className="foot__links" aria-label="Clinic">
              <h3>Clinic</h3>
              <a href="#care">Who We Treat</a>
              <a href="#team">Our Dentists</a>
              <a href="#visit">First Visit</a>
              <a href="#pricing">Membership</a>
              <a href="#faq">FAQs</a>
            </nav>
            <div className="foot__contact">
              <h3>Contact</h3>
              <a href={directions}><MapPin aria-hidden="true" />{clinicAddress}</a>
              <a href="tel:+918511111566"><Phone aria-hidden="true" />+91 85111 11566</a>
              <a href="tel:+919428038369"><Phone aria-hidden="true" />+91 94280 38369</a>
              <p><Clock aria-hidden="true" />Mon – Sat: 9 AM – 1 PM<br />4:30 PM – 9 PM</p>
            </div>
            <div className="foot__art" aria-hidden="true">
              <Image src="/images/footer-molar.webp" alt="" width={640} height={640} sizes="(max-width: 760px) 38vw, 20vw" />
            </div>
          </div>
          <div className="foot__appointment">
            <CalendarDays aria-hidden="true" />
            <div>
              <h3>Book Your Dental Appointment Today</h3>
              <p>Choose a day and time for your visit.</p>
            </div>
            <a href="#book">Book a Visit <ArrowRight aria-hidden="true" /></a>
          </div>
          <div className="foot__base">
            <span>© 2026 Arshdeep Dental Clinic. All Rights Reserved.</span>
            <a href="#top" aria-label="Back to top"><ArrowUp /></a>
          </div>
        </div>
      </footer>
    </>
  );
}
