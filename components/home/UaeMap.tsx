import { UAE_MAP } from '@/lib/content/uae-map';

/**
 * Stylised UAE coverage map (Natural Earth outline, public domain). City markers show the
 * three service regions — they are not branch or office locations.
 */
const LABELS: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' }> = {
  'abu-dhabi': { dx: -14, dy: 26, anchor: 'end' },
  dubai: { dx: -14, dy: 14, anchor: 'end' },
  sharjah: { dx: 14, dy: -10, anchor: 'start' },
};

export function UaeMap({ className = '' }: { className?: string }) {
  const { width, height, uae, neighbours, cities } = UAE_MAP;
  return (
    <svg
      viewBox={`150 20 ${width - 150} ${height - 120}`}
      className={className}
      role="img"
      aria-labelledby="uae-map-title uae-map-desc"
      preserveAspectRatio="xMidYMid meet"
    >
      <title id="uae-map-title">Map of the United Arab Emirates</title>
      <desc id="uae-map-desc">Service regions marked at Dubai, Abu Dhabi and Sharjah. Markers show service areas, not branch locations.</desc>
      <defs>
        <pattern id="uae-map-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.9" fill="#c6a66b" opacity="0.35" />
        </pattern>
        <radialGradient id="uae-map-glow">
          <stop offset="0" stopColor="#c6a66b" stopOpacity="0.45" />
          <stop offset="1" stopColor="#c6a66b" stopOpacity="0" />
        </radialGradient>
      </defs>

      {neighbours.map((d, i) => (
        <path key={i} d={d} fill="#172437" stroke="#2c3f5a" strokeWidth="0.8" />
      ))}
      <path d={uae} fill="#213148" stroke="#c6a66b" strokeWidth="1.4" strokeLinejoin="round" />
      <path d={uae} fill="url(#uae-map-dots)" />

      <text x="250" y="70" className="fill-ivory/30" style={{ font: '600 11px var(--font-inter), sans-serif', letterSpacing: '0.35em' }}>
        ARABIAN GULF
      </text>
      <text x="575" y="230" className="fill-ivory/30" style={{ font: '600 9px var(--font-inter), sans-serif', letterSpacing: '0.3em' }} transform="rotate(62 575 230)">
        GULF OF OMAN
      </text>

      {cities.map((c) => {
        const l = LABELS[c.slug];
        return (
          <g key={c.slug}>
            <circle cx={c.x} cy={c.y} r="16" fill="url(#uae-map-glow)" />
            <circle cx={c.x} cy={c.y} r="4.5" fill="#c6a66b" stroke="#0b1320" strokeWidth="1.5" />
            <text
              x={c.x + l.dx}
              y={c.y + l.dy}
              textAnchor={l.anchor}
              className="fill-ivory"
              stroke="#0b1320"
              strokeWidth="3.5"
              strokeLinejoin="round"
              paintOrder="stroke"
              style={{ font: '600 12.5px var(--font-inter), sans-serif', letterSpacing: '0.16em' }}
            >
              {c.name.toUpperCase()}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
