import styles from "./Stars.module.css";

interface Star {
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly o: number;
}

interface Layer {
  readonly id: string;
  readonly size: number;
  readonly count: number;
  readonly seed: number;
  readonly maxRadius: number;
}

/** Two tiles of different sizes: laid over each other, the repeat cannot be seen even on a very wide screen. */
const LAYERS: readonly Layer[] = [
  { id: "stars-near", size: 613, count: 26, seed: 7, maxRadius: 1.25 },
  { id: "stars-far", size: 977, count: 90, seed: 41, maxRadius: 0.8 },
];

/** Same stars on every build: a small seeded generator, no Math.random. */
function scatter({ size, count, seed, maxRadius }: Layer): readonly Star[] {
  let state = seed;
  const next = () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
  return Array.from({ length: count }, () => ({
    x: Math.round(next() * size * 10) / 10,
    y: Math.round(next() * size * 10) / 10,
    r: Math.round((0.35 + next() * (maxRadius - 0.35)) * 100) / 100,
    o: Math.round((0.25 + next() * 0.65) * 100) / 100,
  }));
}

/** The night sky behind the whole page. Fixed, still, and drawn once by the browser. */
export function Stars() {
  return (
    <svg className={styles.stars} aria-hidden="true" focusable="false">
      <defs>
        {LAYERS.map((layer) => (
          <pattern key={layer.id} id={layer.id} width={layer.size} height={layer.size} patternUnits="userSpaceOnUse">
            {scatter(layer).map((s) => (
              <circle key={`${s.x}-${s.y}`} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />
            ))}
          </pattern>
        ))}
      </defs>
      {LAYERS.map((layer) => (
        <rect key={layer.id} width="100%" height="100%" fill={`url(#${layer.id})`} />
      ))}
    </svg>
  );
}
