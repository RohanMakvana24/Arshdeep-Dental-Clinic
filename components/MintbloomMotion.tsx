'use client';

import { useEffect } from 'react';

export default function MintbloomMotion() {
  useEffect(() => {
    let disposed = false;
    let cleanupMotion: (() => void) | undefined;
    const root = document.documentElement;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover)').matches;

    const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) =>
      c.querySelector<T>(s);
    const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) =>
      Array.from(c.querySelectorAll<T>(s));
    const pad2 = (n: number) => String(n).padStart(2, '0');
    const ramp = (p: number, a: number, b: number) =>
      Math.max(0, Math.min(1, (p - a) / (b - a)));

    // Tooth gaze helper
    const gaze = (tooth: Element | null, x: number, y: number) => {
      if (!tooth) return;
      const pupil = $('.fx-pupil', tooth);
      if (!pupil) return;
      const r = tooth.getBoundingClientRect();
      const dx = x - (r.left + r.width / 2);
      const dy = y - (r.top + r.height * 0.42);
      const k = Math.min(1, Math.hypot(dx, dy) / 260);
      const a = Math.atan2(dy, dx);
      pupil.setAttribute(
        'transform',
        `translate(${(Math.cos(a) * 3.2 * k).toFixed(2)} ${(Math.sin(a) * 3.2 * k).toFixed(2)})`
      );
    };

    // Click pop on mascots
    const popCleanup: (() => void)[] = [];
    $$('[data-mascot], .fx-tooth').forEach((el) => {
      const onClick = () => {
        el.classList.remove('is-pop');
        void (el as HTMLElement).offsetWidth;
        el.classList.add('is-pop');
      };
      el.addEventListener('click', onClick);
      popCleanup.push(() => el.removeEventListener('click', onClick));
    });

    if (prefersReduced) {
      return () => {
        popCleanup.forEach((fn) => fn());
      };
    }

    const boot = async () => {
      const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('lenis'),
      ]);
      if (disposed) return;

      gsap.registerPlugin(ScrollTrigger);
      root.classList.add('motion');

      // Lenis smooth scroll
      const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      const lenisRaf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(lenisRaf);
      gsap.ticker.lagSmoothing(0);

    // Smooth anchor link navigation via Lenis
    const onAnchorClick = (e: MouseEvent) => {
      const a = (e.target as Element)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = id === '#top' ? document.body : document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: id === '#top' ? 0 : -18 });
    };
    document.addEventListener('click', onAnchorClick);

    // Velocity tracking
    let scrollYPrev = window.scrollY;
    let vel = 0;
    const seenWatchers: {
      el: Element;
      seen: boolean;
      fn: (v: number, dv: number, k: number) => void;
    }[] = [];

    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const w = seenWatchers.find((item) => item.el === en.target);
        if (w) w.seen = en.isIntersecting;
      });
    });

    const whileSeen = (el: Element | null, fn: (v: number, dv: number, k: number) => void) => {
      if (!el) return;
      const item = { el, seen: false, fn };
      seenWatchers.push(item);
      io.observe(el);
    };

    const tickVel = (_time: number, delta: number) => {
      const k = Math.min(3, (delta || 16.67) / 16.67);
      const y = window.scrollY;
      const raw = y - scrollYPrev;
      scrollYPrev = y;
      vel += (raw - vel) * 0.14;
      for (const w of seenWatchers) {
        if (w.seen) w.fn(vel, raw, k);
      }
    };
    gsap.ticker.add(tickVel);

    // Pointer parallax & tooth gaze
    let pointerCleanup = () => {};
    if (canHover) {
      const fx = $('[data-fx]');
      const heroTooth = fx ? $('.fx-tooth', fx) : null;
      const footMascot = $('[data-mascot]');
      const depthItems = fx?.parentElement ? $$('[data-depth]', fx.parentElement) : [];
      let tx = 0;
      let ty = 0;
      let cx = 0;
      let cy = 0;
      let raf = 0;

      const loop = () => {
        cx += (tx - cx) * 0.08;
        cy += (ty - cy) * 0.08;
        depthItems.forEach((el) => {
          const d = parseFloat((el as HTMLElement).dataset.depth || '0');
          (el as HTMLElement).style.translate = `${(cx * d).toFixed(2)}px ${(cy * d).toFixed(2)}px`;
        });
        gaze(heroTooth, tx + window.innerWidth / 2, ty + window.innerHeight / 2);
        gaze(footMascot, tx + window.innerWidth / 2, ty + window.innerHeight / 2);
        raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.2 ? requestAnimationFrame(loop) : 0;
      };

      const onPointerMove = (e: PointerEvent) => {
        tx = e.clientX - window.innerWidth / 2;
        ty = e.clientY - window.innerHeight / 2;
        if (!raf) raf = requestAnimationFrame(loop);
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      pointerCleanup = () => {
        window.removeEventListener('pointermove', onPointerMove);
        if (raf) cancelAnimationFrame(raf);
      };
    }

    // Ribbon SVG helper
    const ribbon = (w: number, d = '') => {
      const attrs = d ? `d="${d}"` : '';
      return (
        `<path class="paste__l" pathLength="1" ${attrs} stroke-width="${(43 * w).toFixed(1)}" style="stroke:var(--ink)"/>` +
        `<path class="paste__l" pathLength="1" ${attrs} stroke-width="${(38 * w).toFixed(1)}" style="stroke:#fff"/>` +
        `<path class="paste__l" pathLength="1" ${attrs} stroke-width="${(24 * w).toFixed(1)}" style="stroke:var(--hi)"/>` +
        `<path class="paste__l" pathLength="1" ${attrs} stroke-width="${(13 * w).toFixed(1)}" style="stroke:#fff"/>` +
        `<path class="paste__l" pathLength="1" ${attrs} stroke-width="${(5 * w).toFixed(1)}" style="stroke:var(--coral)"/>`
      );
    };

    const toothy = (extra = '') =>
      `<g class="ty">` +
      `<path d="M34 10c-16 0-26 12-26 28 0 13 5 21 8 33 4 14 5 30 10 43 3 7 11 7 13 0l7-24c2-6 9-6 11 0l7 24c2 7 10 7 13 0 5-13 6-29 10-43 3-12 8-20 8-33 0-16-10-28-26-28-7 0-10.5 4-17.5 4s-10.5-4-17.5-4Z" fill="#fff" stroke="#132321" stroke-width="2.6" stroke-linejoin="round"/>` +
      `<path class="ty-stain" d="M34 10c-16 0-26 12-26 28 0 13 5 21 8 33 4 14 5 30 10 43 3 7 11 7 13 0l7-24c2-6 9-6 11 0l7 24c2 7 10 7 13 0 5-13 6-29 10-43 3-12 8-20 8-33 0-16-10-28-26-28-7 0-10.5 4-17.5 4s-10.5-4-17.5-4Z" fill="#e5cf99" opacity="1"/>` +
      `<path d="M22 34c1-9 7-14 15-15" fill="none" style="stroke:var(--hi)" stroke-width="5" stroke-linecap="round"/>` +
      `<circle cx="34" cy="66" r="6" fill="#f0907a" opacity=".45"/>` +
      `<circle cx="86" cy="66" r="6" fill="#f0907a" opacity=".45"/>` +
      `<g class="ty-eyes" fill="#132321"><ellipse cx="46" cy="53" rx="4.6" ry="5.8"/><ellipse cx="74" cy="53" rx="4.6" ry="5.8"/></g>` +
      `<path class="ty-mouth" fill="none" stroke="#132321" stroke-width="3" stroke-linecap="round"/>` +
      `${extra}</g>`;

    const setMood = (g: Element | null, k: number, look = 0) => {
      if (!g) return;
      const stain = $<SVGElement>('.ty-stain', g);
      const eyes = $('.ty-eyes', g);
      const mouth = $('.ty-mouth', g);
      if (stain) stain.style.opacity = String(1 - k);
      if (eyes) {
        const sy = 0.25 + 0.75 * k;
        eyes.setAttribute(
          'transform',
          `translate(${look} ${(53 * (1 - sy)).toFixed(2)}) scale(1 ${sy.toFixed(3)})`
        );
      }
      if (mouth) {
        mouth.setAttribute(
          'd',
          `M${50 + look} ${(71 - k * 4).toFixed(1)}q10 ${(-7 + 17 * k).toFixed(1)} 20 0`
        );
      }
    };

    const rollNum = (el: Element | null, next: string) => {
      if (!el || el.textContent === next) return;
      el.textContent = next;
      gsap.fromTo(el, { yPercent: 35, opacity: 0.3 }, { yPercent: 0, opacity: 1, duration: 0.28, ease: 'power2.out' });
    };

    const onEnter = (el: Element, make: () => gsap.core.Animation | void, start = 'top 84%') => {
      let anim: gsap.core.Animation | void;
      ScrollTrigger.create({
        trigger: el,
        start,
        onEnter: () => {
          if (anim) anim.kill();
          anim = make();
        },
        onEnterBack: () => {
          if (anim) anim.kill();
          anim = make();
        },
      });
    };

    const panel = (el: Element | null, start = 'top top') => {
      if (!el) return;
      gsap.fromTo(
        el,
        { clipPath: 'inset(0px 3.4% 0px 3.4% round 32px)' },
        {
          clipPath: 'inset(0px 0px 0px 0px round 0px)',
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 92%', end: start, scrub: true },
        }
      );
    };

    const setupBand = (
      selector: string,
      make: (svg: SVGSVGElement, edge: number) => (p: number) => void
    ) => {
      const box = $(selector);
      if (!box) return;
      const svg = $('svg', box) as SVGSVGElement | null;
      if (!svg) return;
      let update = (_p: number) => {};
      let lastW = 0;
      const rebuild = () => {
        const w = window.innerWidth;
        if (w === lastW) return;
        lastW = w;
        const edge = Math.max(1440, 720 + (w / Math.max(1, box.clientWidth)) * 720);
        svg.setAttribute('viewBox', `0 0 1440 220`);
        update = make(svg, edge);
      };
      rebuild();
      ScrollTrigger.create({
        trigger: box,
        start: 'top 95%',
        end: 'bottom 25%',
        scrub: true,
        onUpdate: (s) => update(s.progress),
      });
      window.addEventListener('resize', rebuild, { passive: true });
    };

    const ctx = gsap.context(() => {
      // 1. HERO entrance & expanding arch window
      const hero = $('[data-hero]');
      if (hero) {
        const stage = $('.hero__stage', hero) as HTMLElement;
        const arch = $('.arch', hero) as HTMLElement;
        const slot = $('.arch-slot', hero) as HTMLElement;
        const img = $('img', arch);
        const chips = $$('[data-chip]', hero);
        const heroTitle = $('.hero__title', hero);
        const heroSub = $('.hero__sub', hero);

        // Reveal hero title & subtitle immediately on load
        if (heroTitle) {
          gsap.fromTo(
            heroTitle,
            { y: 34, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.05, ease: 'expo.out', delay: 0.08 }
          );
        }
        if (heroSub) {
          gsap.fromTo(
            heroSub,
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.95, ease: 'expo.out', delay: 0.22 }
          );
        }

        // Reveal arch window smoothly on mount before scroll takes over
        const startClip = () => {
          const s = stage.getBoundingClientRect();
          const f = slot.getBoundingClientRect();
          const r = (f.width / 2).toFixed(1);
          return `inset(${(f.top - s.top).toFixed(1)}px ${(s.right - f.right).toFixed(1)}px ${(s.bottom - f.bottom).toFixed(1)}px ${(f.left - s.left).toFixed(1)}px round ${r}px ${r}px 26px 26px)`;
        };
        const endFrame = () => {
          const f = parseFloat(getComputedStyle(root).getPropertyValue('--frame')) || 10;
          const top = parseFloat(getComputedStyle(stage).paddingTop) * 0.62;
          return `inset(${top.toFixed(1)}px ${f}px ${f}px ${f}px round 30px 30px 30px 30px)`;
        };

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        tl.fromTo(arch, { clipPath: startClip }, { clipPath: endFrame, duration: 0.6, ease: 'power2.inOut' }, 0)
          .fromTo(img, { scale: 1.3 }, { scale: 1, duration: 0.7, ease: 'power1.out' }, 0)
          .to($('.hero__top', hero), { yPercent: -28, opacity: 0, duration: 0.3 }, 0)
          .to($('.hero__fx', hero), { yPercent: -18, opacity: 0, duration: 0.3 }, 0)
          .to(
            chips,
            {
              x: (i) => parseFloat((chips[i] as HTMLElement).dataset.chip || '1') * 120,
              opacity: 0,
              duration: 0.28,
            },
            0
          )
          .fromTo(
            $('.arch__text', arch),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.26, ease: 'power2.out' },
            0.48
          );
      }

      // Emergency list tick-in
      const sosList = $('.sos__list');
      if (sosList) {
        onEnter(sosList, () => {
          sosList.classList.add('is-in');
        }, 'top 90%');
      }

      // 2. TRUST MARQUEE
      $$('[data-marquee]').forEach((row) => {
        const tr = row.firstElementChild as HTMLElement | null;
        if (!tr) return;
        const originals = Array.from(tr.children);
        if (originals.length <= 6) {
          originals.forEach((li) => {
            const c = li.cloneNode(true) as HTMLElement;
            c.setAttribute('aria-hidden', 'true');
            tr.appendChild(c);
          });
        }
        const tw = gsap.to(tr, {
          xPercent: -50,
          ease: 'none',
          repeat: -1,
          duration: Math.max(26, tr.scrollWidth / 2 / 45),
        });
        tw.totalTime(tw.duration() * 500);
        let dir = 1;
        let now = 1;
        ScrollTrigger.create({
          trigger: row,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (s) => (s.isActive ? tw.resume() : tw.pause()),
        });
        whileSeen(row, (v, _dv, k) => {
          if (Math.abs(v) > 1) dir = v < 0 ? -1 : 1;
          now += (dir * (1 + Math.min(5, Math.abs(v) * 0.12)) - now) * 0.06 * k;
          tw.timeScale(now);
        });
      });

      // 3. STATEMENT photo pills & toothpaste tube squeeze
      $$('.pill-img').forEach((p) => {
        const st = { trigger: p, start: 'top 82%', end: 'top 52%', scrub: true };
        gsap.fromTo(
          p,
          { clipPath: 'inset(0% 50% 0% 50% round 99px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 99px)', ease: 'power2.out', scrollTrigger: st }
        );
        const im = $('img', p);
        if (im) gsap.fromTo(im, { scale: 1.7 }, { scale: 1, ease: 'none', scrollTrigger: { ...st } });
      });

      $$('[data-paste]').forEach((box) => {
        const ls = $$<SVGPathElement>('.paste__l', box);
        const tube = $('.paste__tube', box);
        const body = $('.paste__body', box);
        const path = ls[0];
        if (!path || !tube || !body) return;
        const len = path.getTotalLength();
        const o = { p: 0 };
        const draw = () => {
          const a = path.getPointAtLength(len * o.p);
          const b = path.getPointAtLength(Math.max(0, len * o.p - 6));
          const tilt = (Math.atan2(a.y - b.y, a.x - b.x) * 180) / Math.PI;
          ls.forEach((l) => {
            l.style.strokeDashoffset = String(1 - o.p);
          });
          tube.setAttribute(
            'transform',
            `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${(tilt * 0.45).toFixed(1)})`
          );
        };
        draw();
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: box, start: 'top 92%', end: 'bottom 45%', scrub: 1.2 },
          })
          .to(o, { p: 1, duration: 1, onUpdate: draw }, 0)
          .fromTo(body, { scaleY: 1.06 }, { scaleY: 0.74, duration: 1, transformOrigin: '0% 50%' }, 0);
      });

      // 4. TREATMENTS pinned horizontal track
      $$('[data-htrack]').forEach((track) => {
        const sec = track.closest('section');
        if (!sec) return;
        const pin = $('.treat__pin', sec);
        const bar = $('.treat__bar i', sec) as HTMLElement | null;
        const now = $('.treat__now', sec);
        const cards = $$('.tcard', track);
        const count = $$('.tcard:not(.tcard--cta)', track).length;
        if (!pin) return;

        const mm = gsap.matchMedia();
        mm.add('(min-width: 900px)', () => {
          const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
          let idle: ReturnType<typeof setTimeout> | undefined;
          const tw = gsap.to(track, {
            x: () => -dist(),
            ease: 'none',
            scrollTrigger: {
              trigger: pin,
              start: 'top top',
              end: () => `+=${dist()}`,
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (s) => {
                track.classList.add('is-moving');
                if (idle) clearTimeout(idle);
                idle = setTimeout(() => track.classList.remove('is-moving'), 160);
                if (bar) bar.style.transform = `scaleX(${s.progress.toFixed(3)})`;
                rollNum(now, pad2(Math.min(count, 1 + Math.floor(s.progress * count))));
              },
            },
          });
          cards.forEach((c, i) => {
            const im = $('.tcard__media img', c);
            if (im) {
              gsap.fromTo(
                im,
                { '--px': '-7%' },
                {
                  '--px': '7%',
                  ease: 'none',
                  scrollTrigger: { trigger: c, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true },
                }
              );
            }
            gsap.fromTo(
              c,
              { rotate: i % 2 ? 5 : -5, yPercent: 8 },
              {
                rotate: 0,
                yPercent: 0,
                ease: 'none',
                scrollTrigger: { trigger: c, containerAnimation: tw, start: 'left right', end: 'center 62%', scrub: true },
              }
            );
          });
        });
      });
      panel($('.treat'), 'top top');

      // 5. WALKING TOOTH band (after whitening)
      setupBand('[data-walker]', (svg, edge) => {
        const from = edge + 180;
        const to = 280;
        const ground = (x: number) => 158 + Math.sin(x / 165) * 17;
        const pts: string[] = [];
        for (let x = from; x >= to; x -= 8) pts.push(`${x} ${ground(x).toFixed(1)}`);
        const leg =
          '<g class="leg"><path fill="none" style="stroke:var(--ink)" stroke-width="6" stroke-linecap="round"/><path class="paste__o" d="M9 5H-13C-19 5-19-3-12-4L-3-6V-11H9Z" style="fill:var(--coral)"/></g>';
        const arm =
          '<path class="arm" fill="none" style="stroke:var(--ink)" stroke-width="5" stroke-linecap="round"/>';
        svg.innerHTML =
          ribbon(1, `M${pts.join('L')}`) +
          `<g class="walker">${leg}${arm}${arm}${toothy()}${leg}` +
          Array.from({ length: 7 }, () => '<circle class="bubble" r="10"/>').join('') +
          '<g class="glad" style="color:var(--coral)"><use href="#i-spark" x="-26" y="-10" width="26" height="26"/><use href="#i-spark" x="116" y="4" width="18" height="18" style="color:var(--accent-ink)"/></g></g>';

        const ls = $$<SVGPathElement>('.paste__l', svg);
        const walker = $('.walker', svg);
        const face = $('.ty', svg);
        const legs = $$('.leg', svg);
        const arms = $$('.arm', svg);
        const foam = $$<SVGCircleElement>('.bubble', svg);
        const glad = $<SVGElement>('.glad', svg);
        let len = 0;

        return (p: number) => {
          len = len || ls[0].getTotalLength();
          ls.forEach((l) => {
            l.style.strokeDashoffset = String(1 - p);
          });
          const x = ls[0].getPointAtLength(len * p).x - 74;
          const step = x / 27;
          const k = ramp(p, 0.2, 0.72);
          const bob = Math.abs(Math.sin(step)) * 6;
          walker?.setAttribute('transform', `translate(${(x - 60).toFixed(1)} ${(ground(x) - 127).toFixed(1)})`);
          face?.setAttribute('transform', `translate(0 ${(-bob).toFixed(1)}) rotate(${(-3 + Math.sin(step) * 3.5).toFixed(1)} 60 118)`);
          legs.forEach((g, i) => {
            const a = step + i * Math.PI;
            const hip = i ? 80 : 40;
            const fx = hip - Math.cos(a) * -15;
            const fy = 143 - Math.max(0, Math.sin(a)) * 13;
            g.firstElementChild?.setAttribute(
              'd',
              `M${hip} ${(106 - bob).toFixed(1)}Q${(hip - 7).toFixed(1)} ${(126 - bob / 2).toFixed(1)} ${fx.toFixed(1)} ${(fy - 8).toFixed(1)}`
            );
            g.lastElementChild?.setAttribute(
              'transform',
              `translate(${fx.toFixed(1)} ${fy.toFixed(1)}) rotate(${(Math.max(0, Math.sin(a)) * 16).toFixed(1)})`
            );
          });
          arms.forEach((m, i) => {
            const w = Math.cos(step + i * Math.PI) * 15;
            const sx = i ? 92 : 26;
            m.setAttribute(
              'd',
              `M${sx} ${(70 - bob).toFixed(1)}Q${sx + (i ? 22 : -22)} ${(78 - bob).toFixed(1)} ${(sx + (i ? 20 : -20) + w).toFixed(1)} ${(96 - bob).toFixed(1)}`
            );
          });
          foam.forEach((b, i) => {
            const f = Math.sin(p * Math.PI);
            const r = f * (4 + (i % 3) * 4);
            b.setAttribute('cx', String(20 + i * 16 + Math.sin(p * 12 + i) * 8));
            b.setAttribute('cy', String(26 + ((i * 23) % 40) - p * 18));
            b.setAttribute('r', r.toFixed(1));
            b.style.fill = 'var(--paper)';
            b.style.stroke = 'var(--hi)';
            b.style.strokeWidth = '2';
          });
          setMood(face, k, -4);
          if (glad) glad.style.opacity = String(ramp(p, 0.72, 0.92));
        };
      });

      // 6. SURFING TOOTH WAVE band (before emergency)
      setupBand('[data-relief]', (svg, edge) => {
        const X = 1250;
        const pts: [number, number][] = [];
        let ph = 0.6;
        for (let x = 1360 - edge; x <= X; x += 8) {
          const t = Math.max(0, x / X);
          ph += 8 * (0.0175 - 0.0085 * t);
          pts.push([1440 - x, 168 + Math.sin(ph) * 44 * (1 - t * 0.72) - t * t * 14]);
        }
        svg.innerHTML =
          ribbon(1, `M${pts.map((q) => `${q[0]} ${q[1].toFixed(1)}`).join('L')}`) +
          `<g class="rider">${toothy(
            '<g transform="rotate(-28 88 88)"><rect x="66" y="80" width="42" height="17" rx="8.5" fill="#f4c9b4" stroke="#132321" stroke-width="2"/><path d="M81 85v.1M87 85v.1M93 85v.1M81 92v.1M87 92v.1M93 92v.1" stroke="#132321" stroke-width="2" stroke-linecap="round"/></g>'
          )}` +
          '<g class="glad" style="color:var(--coral)"><use href="#i-spark" x="112" y="-14" width="26" height="26"/><use href="#i-spark" x="-22" y="6" width="18" height="18" style="color:var(--accent-ink)"/></g></g>';

        const ls = $$<SVGPathElement>('.paste__l', svg);
        const rider = $('.rider', svg);
        const glad = $<SVGElement>('.glad', svg);
        const face = $('.ty', svg);
        let len = 0;

        return (p: number) => {
          len = len || ls[0].getTotalLength();
          ls.forEach((l) => {
            l.style.strokeDashoffset = String(1 - p);
          });
          const at = Math.max(0, len * p - 74);
          const a = ls[0].getPointAtLength(at);
          const b = ls[0].getPointAtLength(Math.min(len, at + 10));
          const tilt = (Math.atan((b.y - a.y) / (b.x - a.x || 1)) * 180) / Math.PI;
          const k = ramp(p, 0.38, 0.78);
          rider?.setAttribute(
            'transform',
            `translate(${(a.x - 60).toFixed(1)} ${(a.y - 138).toFixed(1)}) rotate(${(tilt * 0.8).toFixed(1)} 60 138)`
          );
          setMood(face, k, -7);
          const stain = face ? $<SVGElement>('.ty-stain', face) : null;
          if (stain) stain.style.opacity = '0';
          if (glad) glad.style.opacity = String(ramp(p, 0.72, 0.92));
        };
      });

      // 7. GENERIC REVEALS & IMAGE OPEN
      $$('[data-reveal="rise"]').forEach((el) =>
        onEnter(
          el,
          () => {
            el.classList.add('is-in');
            return gsap.fromTo(
              el.children,
              { clipPath: 'inset(100% 0% 0% 0% round 28px)', y: 60 },
              {
                clipPath: 'inset(0% 0% 0% 0% round 28px)',
                y: 0,
                duration: 1.5,
                ease: 'expo.out',
                stagger: { each: 0.1, from: 'center' },
              }
            );
          },
          'top 84%'
        )
      );

      $$('[data-reveal]:not([data-reveal="rise"])').forEach((el) => {
        const kids = (el as HTMLElement).dataset.reveal === 'stagger' ? Array.from(el.children) : [el];
        onEnter(
          el,
          () => gsap.fromTo(kids, { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', stagger: 0.08 }),
          'top 90%'
        );
      });

      $$('[data-split]').forEach((el) => {
        onEnter(
          el,
          () => gsap.fromTo(el, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 1.0, ease: 'expo.out' }),
          'top 90%'
        );
      });

      $$('[data-open]').forEach((el) => {
        const img = $('img', el);
        onEnter(
          el,
          () => {
            const tl = gsap.timeline().fromTo(
              el,
              { clipPath: 'inset(100% 0% 0% 0%)' },
              { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.out' },
              0
            );
            if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.4, ease: 'power3.out' }, 0);
            return tl;
          },
          'top 88%'
        );
      });

      // 8. FIRST VISIT image wipes & ruler
      $$('[data-visit]').forEach((sec) => {
        const media = $$('.visit__img', sec);
        const steps = $$('.vstep', sec);
        const now = $('.visit__now', sec);
        const ruler = $('.ruler', sec) as HTMLElement | null;
        const thumb = $('.ruler__thumb', sec);
        const stepsList = $('.visit__steps', sec);

        if (ruler && stepsList) {
          ScrollTrigger.create({
            trigger: stepsList,
            start: 'top 62%',
            end: 'bottom 62%',
            onUpdate: (s) => {
              ruler.style.setProperty('--p', s.progress.toFixed(4));
              if (thumb) thumb.textContent = `${Math.round(s.progress * 100)}%`;
            },
          });
        }
        media.forEach((m, i) => {
          if (!i || !steps[i]) return;
          gsap.fromTo(
            m,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: { trigger: steps[i], start: 'top 92%', end: 'top 48%', scrub: true },
            }
          );
          const im = $('img', m);
          if (im) {
            gsap.fromTo(
              im,
              { scale: 1.2 },
              {
                scale: 1,
                ease: 'none',
                scrollTrigger: { trigger: steps[i], start: 'top 92%', end: 'top 48%', scrub: true },
              }
            );
          }
        });
        if (stepsList) {
          ScrollTrigger.create({
            trigger: stepsList,
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: () => {
              let idx = 0;
              steps.forEach((st, i) => {
                if (st.getBoundingClientRect().top < window.innerHeight * 0.56) idx = i;
              });
              steps.forEach((st, i) => st.classList.toggle('is-on', i === idx));
              rollNum(now, pad2(idx + 1));
            },
          });
        }
      });

      // 9. RESULTS counters, ring, spark bars, stars
      $$('[data-count]').forEach((el) => {
        const raw = (el as HTMLElement).dataset.count || '0';
        const end = parseFloat(raw);
        const dec = (raw.split('.')[1] || '').length;
        const o = { v: 0 };
        const fmt = (v: number) =>
          v.toLocaleString('en', { minimumFractionDigits: dec, maximumFractionDigits: dec });
        onEnter(el, () =>
          gsap.to(o, {
            v: end,
            duration: 1.6,
            ease: 'power3.out',
            onUpdate: () => {
              el.textContent = fmt(o.v);
            },
          })
        );
      });

      $$('[data-ring]').forEach((box) => {
        const fg = $('.ring__m', box) as SVGElement | null;
        if (!fg) return;
        const v = parseFloat(fg.style.getPropertyValue('--v')) || 96;
        gsap.set(fg, { strokeDashoffset: 100 });
        onEnter(box, () => gsap.to(fg, { strokeDashoffset: 100 - v, duration: 1.7, ease: 'power3.inOut' }));
      });

      $$('[data-spark]').forEach((sp) => {
        const bars = Array.from(sp.children);
        gsap.set(bars, { scaleY: 0 });
        onEnter(sp, () => gsap.to(bars, { scaleY: 1, duration: 1, ease: 'power3.out', stagger: 0.045 }), 'top 90%');
      });

      $$('.bento .stars, .score .stars').forEach((st) => {
        const kids = Array.from(st.children);
        gsap.set(kids, { scale: 0, rotate: -70 });
        onEnter(
          st,
          () => gsap.to(kids, { scale: 1, rotate: 0, duration: 0.9, delay: 0.25, ease: 'back.out(2.4)', stagger: 0.08 }),
          'top 90%'
        );
      });

      // 10. TEAM BADGES swing & floss-box ribbon
      const swing = [
        [-7, -1.5],
        [5, 1.2],
        [-4, -0.8],
        [6, 1.6],
      ];
      $$('.badge').forEach((b, i) => {
        const [a, z] = swing[i % 4];
        gsap.fromTo(
          b,
          { rotate: a, y: 70 },
          {
            rotate: z,
            y: 0,
            ease: 'none',
            scrollTrigger: { trigger: b.parentElement, start: 'top 95%', end: 'top 35%', scrub: 1.1 },
          }
        );
      });

      $$('[data-rope]').forEach((box) => {
        const svg = $('svg', box) as SVGSVGElement | null;
        if (!svg) return;
        const badges = $$<HTMLElement>('.badge');
        const o = { p: 0 };
        svg.innerHTML =
          ribbon(0.56) +
          '<g class="rope__box"><g transform="translate(-10 -42)"><rect x="0" y="0" width="112" height="84" rx="22" style="fill:var(--paper)"/><path d="M0 26H112V62A22 22 0 0 1 90 84H22A22 22 0 0 1 0 62Z" style="fill:var(--teal)"/><rect x="0" y="26" width="112" height="5" style="fill:var(--coral)"/><path d="M14 72H98M20 78H92" style="stroke:var(--ink)" stroke-width="1.4" opacity=".25"/><path d="M12 14C30 9 60 8 84 9" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/><rect class="paste__o" x="0" y="0" width="112" height="84" rx="22"/><rect class="paste__o" x="38" y="-9" width="36" height="10" rx="4" style="fill:var(--hi)"/><rect class="paste__o" x="-9" y="32" width="13" height="20" rx="4" style="fill:var(--hi)"/><use href="#i-tooth" x="20" y="42" width="15" height="18" style="color:var(--hi)"/><text class="paste__label" x="41" y="57">floss</text></g></g>';
        const ls = $$<SVGPathElement>('.paste__l', svg);
        const spool = $('.rope__box', svg);
        let was = '';
        let slack = 0;

        gsap.to(o, {
          p: 1,
          ease: 'none',
          scrollTrigger: { trigger: box, start: 'top 104%', end: 'top 42%', scrub: 1.2 },
        });

        whileSeen($('.badges'), (v, _dv, k) => {
          const boxEl = box as HTMLElement;
          if (!boxEl.offsetWidth) return;
          const W = boxEl.offsetWidth;
          slack += (Math.min(14, Math.abs(v) * 0.25) - slack) * Math.min(1, 0.05 * k);
          const knots = badges.map((b) => [b.offsetLeft + b.offsetWidth / 2, 4 + Number(gsap.getProperty(b, 'y') || 0)]);
          const q: number[][] = [[-60 - boxEl.getBoundingClientRect().left, 18]];
          knots.forEach((n, i) => {
            q.push(n);
            const next = knots[i + 1];
            if (next) q.push([(n[0] + next[0]) / 2, (n[1] + next[1]) / 2 + 24 + slack]);
          });
          q.push([W - 118, 16]);
          const d =
            `M${q[0].join(' ')}` +
            q
              .slice(1)
              .map((n, i) => {
                const h = (n[0] - q[i][0]) * 0.45;
                return `C${[q[i][0] + h, q[i][1], n[0] - h, n[1], n[0], n[1]].map((z) => z.toFixed(1)).join(' ')}`;
              })
              .join('');
          const key = d + o.p;
          if (key === was) return;
          was = key;
          ls.forEach((l) => {
            l.setAttribute('d', d);
            l.style.strokeDashoffset = String(1 - o.p);
          });
          const L = ls[0].getTotalLength();
          const e = ls[0].getPointAtLength(L * o.p);
          const f = ls[0].getPointAtLength(Math.max(0, L * o.p - 8));
          const tilt = (Math.atan2(e.y - f.y, e.x - f.x) * 180) / Math.PI;
          spool?.setAttribute('transform', `translate(${e.x.toFixed(1)} ${e.y.toFixed(1)}) rotate(${(tilt * 0.35).toFixed(1)})`);
        });
      });

      // 11. REVIEWS vertical marquees
      $$('[data-vmarquee]').forEach((col) => {
        const list = col.firstElementChild as HTMLElement | null;
        if (!list) return;
        const originals = Array.from(list.children);
        if (originals.length <= 4) {
          originals.forEach((li) => {
            const c = li.cloneNode(true) as HTMLElement;
            c.setAttribute('aria-hidden', 'true');
            list.appendChild(c);
          });
        }
        const dir = (col as HTMLElement).dataset.vmarquee === 'down' ? 1 : -1;
        const speed = parseFloat((col as HTMLElement).dataset.speed || '42');
        const tw = gsap.fromTo(
          list,
          { yPercent: dir > 0 ? -50 : 0 },
          { yPercent: dir > 0 ? 0 : -50, ease: 'none', repeat: -1, duration: speed }
        );
        ScrollTrigger.create({
          trigger: col,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (s) => (s.isActive ? tw.resume() : tw.pause()),
        });
      });

      // 12. PRICING receipts print out
      $$('[data-receipts]').forEach((wrap) => {
        const clips = $$('.printer__clip .receipt', wrap);
        gsap.set(clips, { yPercent: -102 });
        onEnter(
          wrap,
          () =>
            gsap.to(clips, {
              yPercent: 0,
              duration: 1.25,
              ease: 'back.out(1.2)',
              stagger: 0.14,
            }),
          'top 82%'
        );
      });

      // 13. FOOTER
      const foot = $('.foot');
      if (foot) {
        panel(foot, 'top 35%');
        const mascot = $('.foot__tooth', foot);
        if (mascot) {
          gsap.fromTo(
            mascot,
            { xPercent: 135, rotate: 110 },
            {
              xPercent: 0,
              rotate: 0,
              ease: 'none',
              scrollTrigger: { trigger: foot, start: 'top 70%', end: 'bottom bottom', scrub: 1.2 },
            }
          );
          ScrollTrigger.create({
            trigger: foot,
            start: 'bottom bottom+=140',
            onEnter: () => mascot.classList.add('is-grin'),
            onLeaveBack: () => mascot.classList.remove('is-grin'),
          });
        }
        const wrap = $('.wrap', foot);
        if (wrap) {
          gsap.fromTo(
            wrap,
            { y: -90 },
            {
              y: 0,
              ease: 'none',
              scrollTrigger: { trigger: foot, start: 'top bottom', end: 'bottom bottom', scrub: true },
            }
          );
        }
        const spinRing = $('.spin__ring', foot);
        if (spinRing) {
          const anim = spinRing.getAnimations()[0];
          let rate = 1;
          if (anim) {
            whileSeen($('.spin', foot), (v) => {
              const r = 1 + Math.min(9, Math.abs(v) * 0.35);
              if (Math.abs(r - rate) > 0.04) {
                rate = r;
                anim.playbackRate = r;
              }
            });
          }
        }
      }
    });

      const onLoadRefresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', onLoadRefresh);
      document.fonts?.ready?.then(() => {
        if (!disposed) ScrollTrigger.refresh();
      });

      cleanupMotion = () => {
        window.removeEventListener('load', onLoadRefresh);
        document.removeEventListener('click', onAnchorClick);
        pointerCleanup();
        io.disconnect();
        gsap.ticker.remove(tickVel);
        gsap.ticker.remove(lenisRaf);
        lenis.destroy();
        ctx.revert();
        root.classList.remove('motion');
      };
    };

    void boot();

    return () => {
      disposed = true;
      popCleanup.forEach((fn) => fn());
      if (cleanupMotion) cleanupMotion();
    };
  }, []);

  return null;
}
