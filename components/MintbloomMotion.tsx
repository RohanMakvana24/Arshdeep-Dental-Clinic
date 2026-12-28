'use client';

import { useEffect } from 'react';

export default function MintbloomMotion() {
  useEffect(() => {
    let disposed = false;
    let cleanupMotion: (() => void) | undefined;
    const root = document.documentElement;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) =>
      c.querySelector<T>(s);
    const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) =>
      Array.from(c.querySelectorAll<T>(s));
    const pad2 = (n: number) => String(n).padStart(2, '0');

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

    const ctx = gsap.context(() => {
      // Emergency list tick-in
      const sosList = $('.sos__list');
      if (sosList) {
        onEnter(sosList, () => {
          sosList.classList.add('is-in');
        }, 'top 90%');
      }

      // 3. STATEMENT photo pills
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

      // Follow the fixed anchors of the interactive lanyards.
      $$('[data-rope]').forEach((box) => {
        const svg = $('svg', box) as SVGSVGElement | null;
        if (!svg) return;
        const badges = $$<HTMLElement>('.badge');
        const paste = $$<SVGPathElement>('[data-paste]', svg);
        const foam = $$<SVGPathElement>('[data-foam]', svg);
        const bubbles = $$<SVGCircleElement>('[data-bubbles] circle', svg);
        const tube = $<SVGGElement>('[data-tube]', svg)!;
        const brush = $<SVGGElement>('[data-brush]', svg)!;
        const path = paste[0];
        let was = '';
        let slack = 0;

        whileSeen($('.badges'), (v, _dv, k) => {
          const boxEl = box as HTMLElement;
          if (!boxEl.offsetWidth) return;
          const W = boxEl.offsetWidth;
          const bounds = boxEl.getBoundingClientRect();
          // Follow the live viewport in both directions, including after pinned sections resize.
          const progress = Math.max(0, Math.min(1, 1 - bounds.top / window.innerHeight));
          slack += (Math.min(14, Math.abs(v) * 0.25) - slack) * Math.min(1, 0.05 * k);
          const knots = badges.filter(b => b.offsetTop === badges[0].offsetTop).map((b) => [b.offsetLeft + b.offsetWidth / 2, 4]);
          const q: number[][] = [[-60 - bounds.left, 18]];
          knots.forEach((n, i) => {
            q.push(n);
            const next = knots[i + 1];
            if (next) q.push([(n[0] + next[0]) / 2, (n[1] + next[1]) / 2 + 24 + slack]);
          });
          q.push([W + bounds.left + 60, 16]);
          q.reverse();
          const d =
            `M${q[0].join(' ')}` +
            q
              .slice(1)
              .map((n, i) => {
                const h = (n[0] - q[i][0]) * 0.45;
                return `C${[q[i][0] + h, q[i][1], n[0] - h, n[1], n[0], n[1]].map((z) => z.toFixed(1)).join(' ')}`;
              })
              .join('');
          const key = d + progress;
          if (key === was) return;
          was = key;
          const squeezed = Math.min(1, progress * 2);
          const brushed = Math.max(0, progress * 2 - 1);
          for (const line of [...paste, ...foam]) {
            if (line.getAttribute('d') !== d) line.setAttribute('d', d);
            const coverage = line.hasAttribute('data-paste') ? squeezed : brushed;
            line.style.strokeDashoffset = String(1 - coverage);
          }
          const length = path.getTotalLength();
          const position = (progress: number) => path.getPointAtLength(progress * length);
          const tool = progress < .5 ? tube : brush;
          tube.style.display = tool === tube ? '' : 'none';
          brush.style.display = tool === brush && brushed < 1 ? '' : 'none';
          const point = position(tool === tube ? squeezed : brushed);
          const scale = W < 700 ? .65 : 1;
          const scrub = tool === brush ? Math.sin(brushed * 90) * 5 : 0;
          tool.setAttribute('transform', `translate(${point.x + scrub} ${point.y}) scale(${scale})`);
          const count = Math.min(bubbles.length, Math.ceil(length / 14));
          bubbles.forEach((bubble, i) => {
            const age = brushed - (i + .5) / count;
            bubble.style.display = age > 0 ? '' : 'none';
            if (age <= 0) return;
            const center = position((i + .5) / count);
            const lift = Math.min(1, age * 12) * (7 + i * 13 % 17);
            bubble.setAttribute('cx', String(center.x));
            bubble.setAttribute('cy', String(center.y - (i % 3 ? lift : -6)));
          });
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
        const reveal = gsap.timeline({
          scrollTrigger: { trigger: foot, start: 'top bottom', end: 'bottom bottom', scrub: .5 },
        });
        reveal
          .from($$('.foot__invite, .foot__links, .foot__contact', foot), {
            y: 30, stagger: .1, duration: .65, ease: 'power2.out',
          })
          .from($('.foot__art', foot), {
            y: 28, scale: .94, duration: 1, ease: 'power2.out',
          }, 0)
          .from($('.foot__appointment', foot), { y: 18, duration: .4 }, .55);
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
      if (cleanupMotion) cleanupMotion();
    };
  }, []);

  return null;
}
