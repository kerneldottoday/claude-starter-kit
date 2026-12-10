import type { ReactNode } from "react";
import styles from "./SectionHead.module.css";

interface SectionHeadProps {
  readonly id: string;
  /** What sits in the glowing disc: a step number or a short sign. */
  readonly badge: ReactNode;
  readonly eyebrow: string;
  readonly title: string;
  readonly centered?: boolean;
}

/** The top of every section: a disc in the section's colour, a small line, then the big title. */
export function SectionHead({ id, badge, eyebrow, title, centered = false }: SectionHeadProps) {
  return (
    <div className={centered ? styles.headCentered : styles.head}>
      <span className={styles.badge} aria-hidden="true">
        {badge}
      </span>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
    </div>
  );
}
