'use client';

import { useEffect, useRef, useState } from 'react';
import { THEME_OPTIONS, type ThemeId } from '@/lib/mintbloom-data';

function ThemeIcon({ theme, className }: { theme: ThemeId; className?: string }) {
  switch (theme) {
    case 'mint':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 19C5 11 10 5 19 5c0 9-6 14-14 14Z" />
          <path d="M5 19 13 11" />
        </svg>
      );
    case 'dark':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
        </svg>
      );
    case 'ocean':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 9c1.5 0 1.5-1.5 3-1.5S7.5 9 9 9s1.5-1.5 3-1.5S13.5 9 15 9s1.5-1.5 3-1.5S19.5 9 21 9" />
          <path d="M3 13.5c1.5 0 1.5-1.5 3-1.5s1.5 1.5 3 1.5 1.5-1.5 3-1.5 1.5 1.5 3 1.5 1.5-1.5 3-1.5 1.5 1.5 3 1.5" />
          <path d="M3 18c1.5 0 1.5-1.5 3-1.5S7.5 18 9 18s1.5-1.5 3-1.5S13.5 18 15 18s1.5-1.5 3-1.5S19.5 18 21 18" />
        </svg>
      );
    case 'blossom':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <ellipse cx="12" cy="7" rx="2.6" ry="3.8" transform="rotate(0 12 12)" />
          <ellipse cx="12" cy="7" rx="2.6" ry="3.8" transform="rotate(72 12 12)" />
          <ellipse cx="12" cy="7" rx="2.6" ry="3.8" transform="rotate(144 12 12)" />
          <ellipse cx="12" cy="7" rx="2.6" ry="3.8" transform="rotate(216 12 12)" />
          <ellipse cx="12" cy="7" rx="2.6" ry="3.8" transform="rotate(288 12 12)" />
          <circle cx="12" cy="12" r="1.6" />
        </svg>
      );
    case 'sand':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
        </svg>
      );
  }
}

export default function ThemePicker() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeId>('mint');
  const [hydrated, setHydrated] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const attr = document.documentElement.dataset.theme as ThemeId | undefined;
      if (attr && THEME_OPTIONS.some((o) => o.id === attr)) {
        setTheme(attr);
      }
      setHydrated(true);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('mintbloom-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme, hydrated]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const selectTheme = (next: ThemeId) => {
    setTheme(next);
    setOpen(false);
  };

  return (
    <div ref={rootRef} className={`theme${open ? ' is-open' : ''}`} data-theme-pick>
      <button
        className="theme-btn"
        type="button"
        data-theme-btn
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="theme-pop"
        aria-label="Change theme"
        onClick={() => setOpen((v) => !v)}
      >
        <ThemeIcon theme="mint" className="ti-mint" />
        <ThemeIcon theme="dark" className="ti-dark" />
        <ThemeIcon theme="ocean" className="ti-ocean" />
        <ThemeIcon theme="blossom" className="ti-blossom" />
        <ThemeIcon theme="sand" className="ti-sand" />
      </button>
      <div className="theme-pop" id="theme-pop" role="menu" aria-label="Theme">
        <p className="theme-pop__lab">Theme</p>
        {THEME_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className="theme-opt"
            role="menuitemradio"
            aria-checked={theme === opt.id}
            onClick={() => selectTheme(opt.id)}
          >
            <span className="theme-opt__ic">
              <ThemeIcon theme={opt.id} />
            </span>
            {opt.name}
            <svg className="theme-opt__ok" viewBox="0 0 12 12" aria-hidden="true">
              <use href="#i-check" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
