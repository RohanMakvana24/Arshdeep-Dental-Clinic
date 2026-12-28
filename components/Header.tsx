'use client';

import { useEffect, useState } from 'react';
import ThemePicker from './ThemePicker';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const hdr = document.querySelector('[data-hdr]') as HTMLElement | null;
    if (!hdr) return;
    const onScroll = () => {
      hdr.classList.toggle('is-stuck', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`hdr${menuOpen ? ' is-open' : ''}`} data-hdr>
      <div className="wrap hdr__in">
        <a className="logo" href="#top" onClick={closeMenu}>
          <svg aria-hidden="true">
            <use href="#i-tooth" />
          </svg>
          Arshdeep Dental Clinic
        </a>
        <nav className="nav" id="site-nav" aria-label="Main">
          <a href="#treatments" onClick={closeMenu}>
            Treatments
          </a>
          <a href="#care" onClick={closeMenu}>
            Who we treat
          </a>
          <a href="#team" onClick={closeMenu}>
            Dentists
          </a>
          <a href="#pricing" onClick={closeMenu}>
            Membership
          </a>
          <a href="#faq" onClick={closeMenu}>
            FAQ
          </a>
          <a className="nav__book" href="#book" onClick={closeMenu}>
            Book a visit
          </a>
        </nav>
        <ThemePicker />
        <a className="btn" href="#book">
          Book a visit
          <span className="btn__ic">
            <svg aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </span>
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <svg
            className="i-open"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 9h16M4 15h16" />
          </svg>
          <svg
            className="i-close"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
    </header>
  );
}
