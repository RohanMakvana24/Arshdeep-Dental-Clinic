'use client';

export default function ToothMascotSvg({ idPrefix = 'fx' }: { idPrefix?: string }) {
  const shapeId = `${idPrefix}-tooth-shape`;
  const halfId = `${idPrefix}-half`;
  const lines = Array.from({ length: 26 }, (_, i) => -40 + i * 7);

  return (
    <div className="fx-tooth__in">
      <svg viewBox="0 0 120 130">
        <defs>
          <clipPath id={shapeId}>
            <path d="M34 10c-16 0-26 12-26 28 0 13 5 21 8 33 4 14 5 30 10 43 3 7 11 7 13 0l7-24c2-6 9-6 11 0l7 24c2 7 10 7 13 0 5-13 6-29 10-43 3-12 8-20 8-33 0-16-10-28-26-28-7 0-10.5 4-17.5 4s-10.5-4-17.5-4Z" />
          </clipPath>
          <clipPath id={halfId}>
            <rect x="62" y="0" width="70" height="130" />
          </clipPath>
        </defs>
        <path
          className="fx-paper"
          d="M34 10c-16 0-26 12-26 28 0 13 5 21 8 33 4 14 5 30 10 43 3 7 11 7 13 0l7-24c2-6 9-6 11 0l7 24c2 7 10 7 13 0 5-13 6-29 10-43 3-12 8-20 8-33 0-16-10-28-26-28-7 0-10.5 4-17.5 4s-10.5-4-17.5-4Z"
        />
        <g className="fx-hatch" clipPath={`url(#${shapeId})`}>
          <g clipPath={`url(#${halfId})`}>
            {lines.map((x) => (
              <line key={x} x1={x} y1={0} x2={x + 130} y2={130} />
            ))}
          </g>
        </g>
        <path
          className="fx-o"
          d="M34 10c-16 0-26 12-26 28 0 13 5 21 8 33 4 14 5 30 10 43 3 7 11 7 13 0l7-24c2-6 9-6 11 0l7 24c2 7 10 7 13 0 5-13 6-29 10-43 3-12 8-20 8-33 0-16-10-28-26-28-7 0-10.5 4-17.5 4s-10.5-4-17.5-4Z"
        />
        <path
          d="M22 34c1-9 7-14 15-15"
          fill="none"
          style={{ stroke: 'var(--hi)' }}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle className="fx-coral" cx="36" cy="66" r="6" opacity=".45" />
        <circle className="fx-coral" cx="84" cy="66" r="6" opacity=".45" />
        <g className="fx-eyes">
          <g className="fx-pupil">
            <ellipse className="fx-inkf" cx="46" cy="53" rx="4.6" ry="5.8" />
            <ellipse className="fx-inkf" cx="74" cy="53" rx="4.6" ry="5.8" />
            <circle className="fx-paper" cx="47.6" cy="51" r="1.6" />
            <circle className="fx-paper" cx="75.6" cy="51" r="1.6" />
          </g>
        </g>
        <path className="fx-o fx-smile" d="M52 66q8 7 16 0" />
        <path
          className="fx-grin"
          d="M49 64q11 14 22 0Z"
          style={{ fill: 'var(--coral)', stroke: 'var(--ink)' }}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <g className="fx-twinkle" transform="translate(98 4)">
          <use href="#i-spark" width="20" height="20" style={{ color: 'var(--butter)' }} />
        </g>
      </svg>
    </div>
  );
}
