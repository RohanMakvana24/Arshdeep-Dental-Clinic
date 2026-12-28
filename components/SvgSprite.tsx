export default function SvgSprite() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: 'absolute' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="g-gold" x1="0" y1="0" x2=".35" y2="1">
          <stop offset="0" stopColor="#fff2bd" />
          <stop offset=".4" stopColor="#ffd257" />
          <stop offset=".75" stopColor="#f2a91f" />
          <stop offset="1" stopColor="#d4840e" />
        </linearGradient>
        <linearGradient id="g-metal" x1="0" x2="1">
          <stop offset="0" stopColor="#9aa6a5" />
          <stop offset=".35" stopColor="#f4f7f6" />
          <stop offset=".6" stopColor="#c3cccb" />
          <stop offset="1" stopColor="#8b9796" />
        </linearGradient>
      </defs>

      <symbol id="i-arrow" viewBox="0 0 16 16">
        <path
          d="M3 8h10M9 4l4 4-4 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>

      <symbol id="i-tooth" viewBox="0 0 20 24">
        <path
          fill="currentColor"
          d="M6.2 1.5C3.4 1.5 1.5 3.7 1.5 6.7c0 2.4.9 3.9 1.5 6 .7 2.3.9 5 1.8 7.2.5 1.2 1.9 1.2 2.3 0l1.4-4.4c.3-.8 1.3-.8 1.6 0l1.4 4.4c.4 1.2 1.8 1.2 2.3 0 .9-2.2 1.1-4.9 1.8-7.2.6-2.1 1.5-3.6 1.5-6 0-3-1.9-5.2-4.7-5.2-1.5 0-2.3.7-3.8.7S7.7 1.5 6.2 1.5Z"
        />
      </symbol>

      <symbol id="i-star" viewBox="0 0 20 20">
        <path
          d="M10 1.8l2.55 5.17 5.7.83-4.13 4.02.98 5.68L10 14.82l-5.1 2.68.98-5.68L1.75 7.8l5.7-.83z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth=".7"
          strokeLinejoin="round"
        />
      </symbol>

      <symbol id="i-spark" viewBox="0 0 40 40">
        <path
          fill="currentColor"
          d="M20 1c1.2 11.6 7.4 17.8 19 19-11.6 1.2-17.8 7.4-19 19-1.2-11.6-7.4-17.8-19-19C12.6 18.8 18.8 12.6 20 1Z"
        />
      </symbol>

      <symbol id="i-check" viewBox="0 0 12 12">
        <path
          d="m2.5 6.3 2.3 2.2 4.7-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>

      <symbol id="i-clasp" viewBox="0 0 30 46">
        <rect x="6" y="0" width="18" height="12" rx="2" fill="url(#g-metal)" />
        <rect x="3" y="10" width="24" height="9" rx="4.5" fill="url(#g-metal)" />
        <rect x="8" y="17" width="14" height="27" rx="4" fill="url(#g-metal)" />
        <rect x="12.5" y="22" width="5" height="15" rx="2.5" fill="#6f7b7a" opacity=".55" />
      </symbol>

      <symbol id="e-smile" viewBox="0 0 120 130">
        <path
          d="M34 10c-16 0-26 12-26 28 0 13 5 21 8 33 4 14 5 30 10 43 3 7 11 7 13 0l7-24c2-6 9-6 11 0l7 24c2 7 10 7 13 0 5-13 6-29 10-43 3-12 8-20 8-33 0-16-10-28-26-28-7 0-10.5 4-17.5 4s-10.5-4-17.5-4Z"
          fill="#fff"
          style={{ stroke: 'var(--ink)' }}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M23 36c1-9 6-13 13-14"
          fill="none"
          style={{ stroke: 'var(--hi)' }}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <g transform="translate(23 18) scale(1.85)">
          <circle cx="8" cy="24" r="3.4" fill="#ff8f6b" opacity=".5" />
          <circle cx="32" cy="24" r="3.4" fill="#ff8f6b" opacity=".5" />
          <g className="emo-eyes" fill="#132321">
            <ellipse cx="14" cy="15.5" rx="2.3" ry="3.2" />
            <ellipse cx="26" cy="15.5" rx="2.3" ry="3.2" />
          </g>
          <g className="emo-mouth">
            <path d="M11 22.5H29C29 29 25 33 20 33S11 29 11 22.5Z" fill="#132321" />
            <path d="M12 22.5H28L27.2 25.5H12.8Z" fill="#fff" />
            <path
              d="M14.8 31C16 28.8 18 28 20 28S24 28.8 25.2 31C23.8 32.3 22 33 20 33S16.2 32.3 14.8 31Z"
              fill="#ff6f61"
            />
          </g>
        </g>
      </symbol>

      <symbol id="e-love" viewBox="0 0 120 130">
        <path
          d="M34 10c-16 0-26 12-26 28 0 13 5 21 8 33 4 14 5 30 10 43 3 7 11 7 13 0l7-24c2-6 9-6 11 0l7 24c2 7 10 7 13 0 5-13 6-29 10-43 3-12 8-20 8-33 0-16-10-28-26-28-7 0-10.5 4-17.5 4s-10.5-4-17.5-4Z"
          fill="#fff"
          style={{ stroke: 'var(--ink)' }}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M23 36c1-9 6-13 13-14"
          fill="none"
          style={{ stroke: 'var(--hi)' }}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <g transform="translate(23 18) scale(1.85)">
          <circle cx="8" cy="24" r="3.4" fill="#ff8f6b" opacity=".5" />
          <circle cx="32" cy="24" r="3.4" fill="#ff8f6b" opacity=".5" />
          <g className="emo-hearts" fill="#f0506a">
            <path d="M13 11.8c-1.7-2.2-5-1.2-5 1.5 0 2.2 2.7 3.9 5 5.7 2.3-1.8 5-3.5 5-5.7 0-2.7-3.3-3.7-5-1.5Z" />
            <path d="M27 11.8c-1.7-2.2-5-1.2-5 1.5 0 2.2 2.7 3.9 5 5.7 2.3-1.8 5-3.5 5-5.7 0-2.7-3.3-3.7-5-1.5Z" />
          </g>
          <g className="emo-mouth">
            <path d="M11 22.5H29C29 29 25 33 20 33S11 29 11 22.5Z" fill="#132321" />
            <path d="M12 22.5H28L27.2 25.5H12.8Z" fill="#fff" />
            <path
              d="M14.8 31C16 28.8 18 28 20 28S24 28.8 25.2 31C23.8 32.3 22 33 20 33S16.2 32.3 14.8 31Z"
              fill="#ff6f61"
            />
          </g>
        </g>
      </symbol>

      <symbol id="e-laugh" viewBox="0 0 120 130">
        <path
          d="M34 10c-16 0-26 12-26 28 0 13 5 21 8 33 4 14 5 30 10 43 3 7 11 7 13 0l7-24c2-6 9-6 11 0l7 24c2 7 10 7 13 0 5-13 6-29 10-43 3-12 8-20 8-33 0-16-10-28-26-28-7 0-10.5 4-17.5 4s-10.5-4-17.5-4Z"
          fill="#fff"
          style={{ stroke: 'var(--ink)' }}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M23 36c1-9 6-13 13-14"
          fill="none"
          style={{ stroke: 'var(--hi)' }}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <g transform="translate(23 18) scale(1.85)">
          <circle cx="8" cy="24" r="3.4" fill="#ff8f6b" opacity=".5" />
          <circle cx="32" cy="24" r="3.4" fill="#ff8f6b" opacity=".5" />
          <path
            className="emo-laugh"
            d="M9.5 17.5C11 13 15.5 13 17 17.5M23 17.5C24.5 13 29 13 30.5 17.5"
            fill="none"
            stroke="#132321"
            strokeWidth="2.7"
            strokeLinecap="round"
          />
          <g className="emo-mouth">
            <path d="M11 22.5H29C29 29 25 33 20 33S11 29 11 22.5Z" fill="#132321" />
            <path d="M12 22.5H28L27.2 25.5H12.8Z" fill="#fff" />
            <path
              d="M14.8 31C16 28.8 18 28 20 28S24 28.8 25.2 31C23.8 32.3 22 33 20 33S16.2 32.3 14.8 31Z"
              fill="#ff6f61"
            />
          </g>
        </g>
      </symbol>

      <symbol id="i-plus" viewBox="0 0 14 14">
        <path
          d="M7 1.5v11M1.5 7h11"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </symbol>
    </svg>
  );
}
