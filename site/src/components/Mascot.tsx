import styles from "./Mascot.module.css";

/** One facet of the crystal: points in the 64×64 grid, and its tone. */
interface Facet {
  readonly points: string;
  readonly fill: string;
}

// Promptite is a mineral ("-ite"): a pink quartz point with a prompt for a face.
// Light comes from the top left, so tones go light (top) → accent (front) → deep (bottom right).
const FACETS: readonly Facet[] = [
  { points: "32,3 14,19 22,21", fill: "#ffb3cc" },
  { points: "32,3 22,21 42,21", fill: "#ffd1e0" },
  { points: "32,3 42,21 50,19", fill: "#ff8db3" },
  { points: "14,19 22,21 22,44 14,46", fill: "#ff6a9c" },
  { points: "22,21 42,21 42,44 22,44", fill: "#ff3d7f" },
  { points: "42,21 50,19 50,46 42,44", fill: "#d92566" },
  { points: "14,46 22,44 32,61", fill: "#d92566" },
  { points: "22,44 42,44 32,61", fill: "#c71d5a" },
  { points: "42,44 50,46 32,61", fill: "#9e1243" },
];

interface MascotProps {
  readonly size: number;
  /** Floats and blinks in the hero; still everywhere else and under reduced motion. */
  readonly alive?: boolean;
  readonly className?: string | undefined;
}

export function Mascot({ size, alive = false, className }: MascotProps) {
  const classes = [styles.mascot, alive ? styles.alive : "", className ?? ""].filter(Boolean).join(" ");
  return (
    <svg className={classes} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <g className={styles.body}>
        {FACETS.map((f) => (
          <polygon key={f.points} points={f.points} fill={f.fill} />
        ))}
        <polygon points="32,3 14,19 14,46 32,61 50,46 50,19" fill="none" stroke="#7a0d34" strokeWidth="1" strokeLinejoin="round" />
        <path d="M25.5 28l5 4.5-5 4.5" stroke="var(--night)" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect className={styles.cursor} x="33" y="35.4" width="6" height="2.6" rx="1.3" fill="var(--night)" />
        <path d="M26 6.5l3-2.6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
      </g>
    </svg>
  );
}
