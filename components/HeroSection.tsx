import DentalScene from './DentalScene';
import Image from 'next/image';
import {
  ArrowDownRight,
  ArrowRight,
  CalendarDays,
  CircleHelp,
  MapPin,
  ScanLine,
  Sparkles,
  Stethoscope,
  UsersRound,
} from 'lucide-react';

const careLinks = [
  { label: 'Dental Check-ups', icon: Stethoscope, href: '#treatments' },
  { label: 'Dental Implants', icon: ScanLine, href: '#treatments' },
  { label: 'Teeth Whitening', icon: Sparkles, href: '#whitening' },
  { label: 'Family Dental Care', icon: UsersRound, href: '#treatments' },
];

const treatments = [
  { label: 'Check-ups', href: '#treatments', position: 'checkup' },
  { label: 'Clear Aligners', href: '#treatments', position: 'aligners' },
  { label: 'Kids’ Dentistry', href: '#treatments', position: 'kids' },
  { label: 'Teeth Whitening', href: '#whitening', position: 'whitening' },
  { label: 'Dental Implants', href: '#treatments', position: 'implants' },
  { label: 'Crowns', href: '#treatments', position: 'crowns' },
];

const visitLinks = [
  { label: 'Appointments', icon: CalendarDays, href: '#book' },
  { label: 'Treatments', icon: Stethoscope, href: '#treatments' },
  { label: 'Your First Visit', icon: MapPin, href: '#visit' },
  { label: 'Common Questions', icon: CircleHelp, href: '#faq' },
];

export default function HeroSection() {
  return (
    <section className="clinic-hero" aria-labelledby="clinic-hero-title">
      <div className="wrap clinic-hero__layout">
        <div className="clinic-hero__content">
          <p className="clinic-hero__badge">
            <MapPin size={16} aria-hidden="true" /> Dental Care in Rajkot
          </p>
          <h1 id="clinic-hero-title">
            Arshdeep <span>Dental Clinic</span>
          </h1>
          <p className="clinic-hero__lead">
            Complete dental care for a healthier, confident and brighter smile.
          </p>
          <div className="clinic-hero__actions">
            <a className="clinic-hero__book" href="#book">
              Book Appointment <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="clinic-hero__visit" href="#visit">
              Explore the Clinic <ArrowDownRight size={17} aria-hidden="true" />
            </a>
          </div>
          <ul className="clinic-hero__care">
            {careLinks.map(({ label, icon: Icon, href }) => (
              <li key={label}>
                <a href={href}>
                  <Icon size={23} aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="clinic-hero__stage">
          <Image
            className="clinic-hero__art"
            src="/images/arshdeep-hero-molar.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 760px) 92vw, (max-width: 1400px) 52vw, 740px"
          />
          <DentalScene />
          <ul className="clinic-hero__orbit" aria-label="Explore treatments">
            {treatments.map(({ label, href, position }) => (
              <li className={`clinic-hero__tile clinic-hero__tile--${position}`} key={label}>
                <a href={href}>
                  <svg aria-hidden="true">
                    <use href={position === 'whitening' ? '#i-spark' : '#i-tooth'} />
                  </svg>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a className="clinic-hero__explore" href="#treatments">
            Explore Treatments <ArrowDownRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <nav className="wrap clinic-hero__quick" aria-label="Clinic quick links">
        {visitLinks.map(({ label, icon: Icon, href }) => (
          <a key={label} href={href}>
            <Icon size={19} aria-hidden="true" />
            {label}
          </a>
        ))}
      </nav>
    </section>
  );
}
