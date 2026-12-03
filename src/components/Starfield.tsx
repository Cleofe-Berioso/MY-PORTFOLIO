import { useMemo } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  o: number;
  warm: boolean;
}

/** Small deterministic PRNG so the sky looks the same on every visit. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeStars(count: number): Star[] {
  const rand = mulberry32(1987);
  return Array.from({ length: count }, () => {
    const y = rand() * 900;
    // Fewer, dimmer stars toward the horizon.
    const depth = 1 - y / 900;
    return {
      x: rand() * 1600,
      y,
      r: 0.5 + rand() ** 3 * 1.7,
      o: 0.25 + rand() * 0.65 * (0.4 + depth * 0.6),
      warm: rand() < 0.12,
    };
  });
}

export function Starfield() {
  const stars = useMemo(() => makeStars(220), []);

  return (
    <svg
      aria-hidden="true"
      className="starfield"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1600 900"
    >
      {stars.map((s, i) => (
        <circle
          key={i}
          cx={s.x.toFixed(1)}
          cy={s.y.toFixed(1)}
          fill={s.warm ? '#ffd98a' : '#f3efe2'}
          opacity={s.o.toFixed(2)}
          r={s.r.toFixed(2)}
        />
      ))}
    </svg>
  );
}
