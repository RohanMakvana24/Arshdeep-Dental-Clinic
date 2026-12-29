'use client';

import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock, MoveHorizontal, ShieldCheck, Sparkles } from 'lucide-react';
import { SYMPTOM_ZONES, type SymptomZone } from '@/lib/mintbloom-data';

const BEAM_HALF_PCT = 10.5; // Total visible X-ray scanner band width = 21% of frame

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function findNearestZone(pct: number): SymptomZone {
  let nearest = SYMPTOM_ZONES[0];
  let minD = Infinity;
  for (const z of SYMPTOM_ZONES) {
    const d = Math.abs(z.beamX - pct);
    if (d < minD) {
      minD = d;
      nearest = z;
    }
  }
  return nearest;
}

export default function SymptomScanner() {
  const stageRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<HTMLDivElement>(null);
  const xrayMaskRef = useRef<HTMLDivElement>(null);
  const lensFrameRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  const draggingRef = useRef(false);
  const userLockedRef = useRef(false);
  const activeIdRef = useRef<string>(SYMPTOM_ZONES[2].id);

  // Smooth RAF lerp refs (zero React re-renders per pixel!)
  const targetPctRef = useRef<number>(SYMPTOM_ZONES[2].beamX);
  const currentPctRef = useRef<number>(SYMPTOM_ZONES[2].beamX);
  const rafRef = useRef<number>(0);

  const [activeId, setActiveId] = useState<string>(SYMPTOM_ZONES[2].id);
  const [userLocked, setUserLocked] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const activeZone: SymptomZone =
    SYMPTOM_ZONES.find((z) => z.id === activeId) ?? SYMPTOM_ZONES[0];

  const applyBeamVisual = useCallback((pct: number) => {
    const leftEdge = clamp(pct - BEAM_HALF_PCT, 0, 100);
    const rightInset = clamp(100 - (pct + BEAM_HALF_PCT), 0, 100);
    const bandWidth = Math.max(0, 100 - leftEdge - rightInset);

    if (xrayMaskRef.current) {
      xrayMaskRef.current.style.clipPath = `inset(0 ${rightInset.toFixed(3)}% 0 ${leftEdge.toFixed(3)}%)`;
    }
    if (lensFrameRef.current) {
      // Pure GPU translate3d relative to lens width (leftEdge / bandWidth * 100%)
      lensFrameRef.current.style.left = `${leftEdge.toFixed(3)}%`;
      lensFrameRef.current.style.width = `${bandWidth.toFixed(3)}%`;
    }
  }, []);

  const scheduleLerp = useCallback(() => {
    if (rafRef.current) return;
    const tick = () => {
      const target = targetPctRef.current;
      const current = currentPctRef.current;
      const diff = target - current;
      // Tighter response while dragging, silky inertia on scroll/tab snap
      const ease = draggingRef.current ? 0.34 : 0.14;

      if (Math.abs(diff) < 0.03) {
        currentPctRef.current = target;
        applyBeamVisual(target);
        rafRef.current = 0;
        return;
      }

      const next = current + diff * ease;
      currentPctRef.current = next;
      applyBeamVisual(next);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [applyBeamVisual]);

  const setActiveIfChanged = useCallback((nextId: string) => {
    if (activeIdRef.current !== nextId) {
      activeIdRef.current = nextId;
      setActiveId(nextId);
    }
  }, []);

  const handleSelect = useCallback(
    (zone: SymptomZone, scrollCard = false) => {
      setUserLocked(true);
      userLockedRef.current = true;
      setActiveIfChanged(zone.id);
      targetPctRef.current = zone.beamX;
      scheduleLerp();

      if (scrollCard && deckRef.current) {
        const btn = deckRef.current.querySelector<HTMLButtonElement>(`[data-zone="${zone.id}"]`);
        btn?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    },
    [scheduleLerp, setActiveIfChanged]
  );

  const scrubToClientX = useCallback(
    (clientX: number) => {
      const el = viewerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const rawPct = ((clientX - rect.left) / rect.width) * 100;
      const nextPct = clamp(rawPct, 12, 88);
      targetPctRef.current = nextPct;
      scheduleLerp();
      setActiveIfChanged(findNearestZone(nextPct).id);
    },
    [scheduleLerp, setActiveIfChanged]
  );

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as Element)?.closest('.xscan__pin')) return;
    draggingRef.current = true;
    setIsDragging(true);
    setUserLocked(true);
    userLockedRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubToClientX(e.clientX);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    scrubToClientX(e.clientX);
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if not captured
    }
  };

  // Initial paint + cleanup RAF
  useEffect(() => {
    applyBeamVisual(currentPctRef.current);
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [applyBeamVisual]);

  // Scroll-linked X-ray light-beam sweep via GSAP ScrollTrigger (feeds targetPctRef directly — zero React lag!)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !stageRef.current) return;

    let disposed = false;
    let stInstance: { kill: () => void } | undefined;

    const init = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (disposed || !stageRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      stInstance = ScrollTrigger.create({
        trigger: stageRef.current,
        start: 'top 78%',
        end: 'bottom 28%',
        scrub: true,
        onUpdate: (self) => {
          if (userLockedRef.current || draggingRef.current) return;
          const pct = 28 + self.progress * 44; // sweeps across real dental arch (28%..72%)
          targetPctRef.current = pct;
          scheduleLerp();
          setActiveIfChanged(findNearestZone(pct).id);
        },
      });
    };

    void init();

    return () => {
      disposed = true;
      stInstance?.kill();
    };
  }, [scheduleLerp, setActiveIfChanged]);

  const initialLeft = clamp(SYMPTOM_ZONES[2].beamX - BEAM_HALF_PCT, 0, 100);
  const initialRight = clamp(100 - (SYMPTOM_ZONES[2].beamX + BEAM_HALF_PCT), 0, 100);

  return (
    <section
      id="symptom-finder"
      className="xscan sec"
      aria-labelledby="xscan-title"
      style={{ '--xscan-accent': activeZone.accent } as CSSProperties}
    >
      <div className="wrap">
        <div className="shead xscan__head">
          <div className="shead__main">
            <h2 id="xscan-title" className="h2">
              What’s bothering your <em>smile?</em>
            </h2>
          </div>
          <div className="shead__side">
            <p className="lead">
              Scroll or drag the X-ray lens across the arch to reveal roots beneath the enamel, or
              tap a concern pin for a calm recommendation.
            </p>
            {userLocked && (
              <button
                type="button"
                className="xscan__unlock"
                onClick={() => {
                  setUserLocked(false);
                  userLockedRef.current = false;
                }}
              >
                <Sparkles size={14} aria-hidden="true" />
                Resume scroll scan
              </button>
            )}
          </div>
        </div>

        <div className="xscan__shell" ref={stageRef}>
          {/* Left: Photorealistic Studio Dental Arch + Smooth RAF X-Ray Reveal Scanner */}
          <div className="xscan__stage">
            <div className="xscan__stage-top">
              <span className="xscan__status">
                <i aria-hidden="true" />
                {isDragging
                  ? 'Scanning arch…'
                  : userLocked
                    ? `Focused on ${activeZone.fdi}`
                    : 'Live CBCT X-ray scan'}
              </span>
              <span className="xscan__hint">
                <MoveHorizontal size={13} aria-hidden="true" />
                Drag lens or tap pin
              </span>
            </div>

            <div
              ref={viewerRef}
              className={`xscan__viewer${isDragging ? ' is-dragging' : ''}`}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              role="region"
              aria-label="Interactive dental arch with draggable X-ray reveal lens"
            >
              {/* Base Layer: Soft blush-ivory studio render (matches light themes seamlessly) */}
              <img
                src="/images/dental-arch-studio-light.jpg"
                alt="Photorealistic studio dental arch showing upper and lower teeth"
                className="xscan__img xscan__img--base xscan__img--light"
                draggable={false}
                width={1408}
                height={768}
              />
              {/* Dark theme base swap so dark mode stays seamless too */}
              <img
                src="/images/dental-arch-studio.jpg"
                alt=""
                aria-hidden="true"
                className="xscan__img xscan__img--base xscan__img--dark"
                draggable={false}
                width={1408}
                height={768}
              />

              {/* Reveal Layer: Pixel-aligned translucent cyan CBCT X-ray clipped smoothly via RAF */}
              <div
                ref={xrayMaskRef}
                className="xscan__xray-mask"
                style={{ clipPath: `inset(0 ${initialRight}% 0 ${initialLeft}%)` }}
                aria-hidden="true"
              >
                <img
                  src="/images/dental-arch-xray.jpg"
                  alt=""
                  className="xscan__img xscan__img--xray"
                  draggable={false}
                  width={1408}
                  height={768}
                />
              </div>

              {/* Optical glass scanner frame overlay */}
              <div
                ref={lensFrameRef}
                className="xscan__lens-frame"
                style={{ left: `${initialLeft}%`, width: `${100 - initialLeft - initialRight}%` }}
                aria-hidden="true"
              >
                <span className="xscan__lens-centerline" />
                <span className="xscan__lens-tag">X-RAY</span>
                <span className="xscan__lens-handle">
                  <MoveHorizontal size={13} aria-hidden="true" />
                </span>
              </div>

              {/* Precision medical viewfinder corner brackets snapping onto active tooth */}
              <span
                className="xscan__reticle"
                style={{ left: `${activeZone.cx}%`, top: `${activeZone.cy}%` }}
                aria-hidden="true"
              />

              {/* Interactive micro-pins pinned directly to real tooth coordinates */}
              {SYMPTOM_ZONES.map((z) => {
                const isActive = z.id === activeZone.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    className={`xscan__pin${isActive ? ' is-active' : ''}`}
                    style={
                      {
                        left: `${z.cx}%`,
                        top: `${z.cy}%`,
                        '--pin-accent': z.accent,
                      } as CSSProperties
                    }
                    aria-label={`${z.label} — tooth ${z.fdi}`}
                    aria-pressed={isActive}
                    onClick={() => handleSelect(z, true)}
                  >
                    <span className="xscan__pin-ring" aria-hidden="true" />
                    <span className="xscan__pin-core" aria-hidden="true" />
                    <span className="xscan__pin-tip" aria-hidden="true">
                      {z.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="xscan__stage-foot">
              <span>Porcelain view · CBCT X-ray</span>
              <span>Tooth chart {activeZone.fdi}</span>
            </div>
          </div>

          {/* Right: Tactile Doctor's Chair Note card */}
          <aside className="xscan__note" aria-live="polite" key={activeZone.id}>
            <div className="xscan__note-head">
              <span className={`xscan__urgency${activeZone.urgent ? ' is-urgent' : ''}`}>
                {activeZone.urgency}
              </span>
              <span className="xscan__fdi">{activeZone.fdi}</span>
            </div>

            <div className="xscan__note-body">
              <p className="xscan__zone">{activeZone.zoneLabel}</p>
              <h3 className="xscan__title">{activeZone.label}</h3>
              <p className="xscan__copy">{activeZone.note}</p>
            </div>

            <div className="xscan__plan">
              <p className="xscan__plan-label">Recommended care</p>
              <p className="xscan__plan-name">{activeZone.treatment}</p>
              <div className="xscan__meta">
                <span>
                  <Clock size={14} aria-hidden="true" />
                  {activeZone.duration}
                </span>
                <span>
                  <ShieldCheck size={14} aria-hidden="true" />
                  Written estimate first
                </span>
              </div>
            </div>

            <p className="xscan__reassure">{activeZone.reassurance}</p>

            <div className="xscan__note-actions">
              <a className="btn xscan__cta" href={activeZone.ctaHref}>
                {activeZone.ctaLabel}
                <span className="btn__ic">
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </a>
            </div>
          </aside>
        </div>

        {/* Bottom quick-select bar / mobile horizontal swipe deck */}
        <div className="xscan__deck" ref={deckRef} role="tablist" aria-label="Choose a dental concern">
          {SYMPTOM_ZONES.map((z) => {
            const isActive = z.id === activeZone.id;
            return (
              <button
                key={z.id}
                type="button"
                role="tab"
                data-zone={z.id}
                aria-selected={isActive}
                className={`xscan__tab${isActive ? ' is-active' : ''}`}
                style={{ '--tab-accent': z.accent } as CSSProperties}
                onClick={() => handleSelect(z)}
              >
                <span className="xscan__tab-dot" aria-hidden="true" />
                <span className="xscan__tab-label">{z.shortLabel}</span>
                <span className="xscan__tab-fdi">{z.fdi}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
