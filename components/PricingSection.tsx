'use client';

import { useEffect, useRef, useState } from 'react';
import { PRICING_PLANS } from '@/lib/mintbloom-data';

export default function PricingSection() {
  const [period, setPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const groupRef = useRef<HTMLDivElement>(null);
  const btnMonthlyRef = useRef<HTMLButtonElement>(null);
  const btnYearlyRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const g = groupRef.current;
    const activeBtn = period === 'monthly' ? btnMonthlyRef.current : btnYearlyRef.current;
    if (!g || !activeBtn) return;
    g.style.setProperty('--x', `${activeBtn.offsetLeft}px`);
    g.style.setProperty('--w', `${activeBtn.offsetWidth}px`);
  }, [period]);

  useEffect(() => {
    const onResize = () => {
      const g = groupRef.current;
      const activeBtn = period === 'monthly' ? btnMonthlyRef.current : btnYearlyRef.current;
      if (!g || !activeBtn) return;
      g.style.setProperty('--x', `${activeBtn.offsetLeft}px`);
      g.style.setProperty('--w', `${activeBtn.offsetWidth}px`);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [period]);

  return (
    <section id="pricing" className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="shead">
          <div className="shead__main">
            <p className="eyebrow">Membership</p>
            <h2 className="h2" data-split>
              No insurance? <em>Join the club</em>
            </h2>
          </div>
          <div className="shead__side" data-reveal>
            <p className="lead">
              One monthly fee covers your routine care and takes money off everything else. Cancel
              any time.
            </p>
            <div>
              <div
                ref={groupRef}
                className="seg has-thumb"
                role="group"
                aria-label="Billing period"
                data-toggle
              >
                <button
                  ref={btnMonthlyRef}
                  type="button"
                  aria-pressed={period === 'monthly'}
                  data-period="monthly"
                  onClick={() => setPeriod('monthly')}
                >
                  Monthly
                </button>
                <button
                  ref={btnYearlyRef}
                  type="button"
                  aria-pressed={period === 'yearly'}
                  data-period="yearly"
                  onClick={() => setPeriod('yearly')}
                >
                  Yearly
                </button>
              </div>
              <span className="seg__save">2 months free yearly</span>
            </div>
          </div>
        </div>

        <div className="plans" data-receipts>
          {PRICING_PLANS.map((plan) => (
            <div key={plan.no} className="printer">
              <div className="printer__clip">
                <article className={`receipt${plan.highlight ? ' receipt--hi' : ''}`}>
                  <p className="receipt__top mono">
                    <span className="receipt__brand">
                      <span className="receipt__mark">
                        <svg aria-hidden="true">
                          <use href="#i-tooth" />
                        </svg>
                      </span>
                      Arshdeep Dental Clinic
                    </span>
                    <span>{plan.no}</span>
                  </p>
                  <p className="receipt__meta">
                    <span>Plan receipt</span>
                    <span>{plan.meta}</span>
                  </p>
                  {plan.badge ? (
                    <div className="receipt__head">
                      <h3 className="receipt__name">{plan.name}</h3>
                      <span className="receipt__badge">
                        <span>
                          <svg aria-hidden="true">
                            <use href="#i-star" />
                          </svg>
                        </span>
                        {plan.badge}
                      </span>
                    </div>
                  ) : (
                    <h3 className="receipt__name">{plan.name}</h3>
                  )}
                  <p className="receipt__for">{plan.desc}</p>
                  <p className="receipt__price">
                    <span className="receipt__num">
                      {period === 'monthly' ? plan.monthly : plan.yearly}
                    </span>
                    <span className="receipt__per">
                      {period === 'monthly' ? 'per month' : 'per year'}
                    </span>
                  </p>
                  <div className="receipt__rule" />
                  <ul className="receipt__items mono">
                    {plan.items.map((item) => (
                      <li key={item.label}>
                        <span>{item.label}</span>
                        <i />
                        <b>{item.value}</b>
                      </li>
                    ))}
                  </ul>
                  <div className="receipt__rule" />
                  <p className="receipt__total mono">
                    <span>{plan.totalLabel}</span>
                    <span>{plan.totalValue}</span>
                  </p>
                  <a className={`btn${plan.highlight ? '' : ' btn--ghost'}`} href="#book">
                    {plan.ctaLabel}
                    <span className="btn__ic">
                      <svg aria-hidden="true">
                        <use href="#i-arrow" />
                      </svg>
                    </span>
                  </a>
                  <div className="receipt__foot">
                    <span className="receipt__thanks">Thank you for smiling</span>
                    <span className="emo" aria-hidden="true">
                      <svg viewBox="0 0 120 130">
                        <use href={plan.highlight ? '#e-love' : '#e-smile'} />
                      </svg>
                    </span>
                  </div>
                </article>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
