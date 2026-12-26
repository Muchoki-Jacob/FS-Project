// The events stage's one lamp, hanging from the top in the middle; its head turns toward the event in the light
// (styles/stage-curtain.css).

export function StageLamp() {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 110" className="stage-lamp pointer-events-none absolute left-1/2 top-0 -translate-x-1/2">
      <defs>
        <linearGradient id="lamp-metal">
          <stop stopColor="var(--color-lamp-dark)" />
          <stop offset="0.3" stopColor="var(--color-lamp-shine)" />
          <stop offset="0.55" stopColor="var(--color-lamp-steel)" />
          <stop offset="1" stopColor="var(--color-lamp-dark)" />
        </linearGradient>
        <radialGradient id="lamp-lens">
          <stop stopColor="white" />
          <stop offset="0.6" stopColor="var(--color-sun-core)" />
          <stop offset="1" stopColor="var(--color-bulb-amber)" />
        </radialGradient>
      </defs>
      <path d="M45 -4h10v22H45z" fill="var(--color-lamp-steel)" />
      <path d="M27 50V26q0-9 9-9h28q9 0 9 9v24" fill="none" stroke="var(--color-lamp-steel)" strokeWidth="5" />
      <g className="stage-lamp-head">
        <path d="M36 26q14-8 28 0l5 44H31z" fill="url(#lamp-metal)" />
        <path d="M34 42h32M33 50h34" stroke="var(--color-lamp-dark)" strokeWidth="2" />
        <path d="M30 68h40l6 20H24z" fill="url(#lamp-metal)" />
        <ellipse cx="50" cy="89" rx="27" ry="10" fill="var(--color-lamp-gold)" />
        <ellipse cx="50" cy="90" rx="23.5" ry="7.5" fill="url(#lamp-lens)" />
      </g>
    </svg>
  );
}
