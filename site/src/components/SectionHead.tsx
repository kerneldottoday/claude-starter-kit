import styles from "./SectionHead.module.css";

interface SectionHeadProps {
  readonly id: string;
  /** The small mono line above the title. */
  readonly eyebrow: string;
  readonly title: string;
  /** One or two sentences under the title, in grey. */
  readonly lead?: string;
  readonly centered?: boolean;
}

/** The top of every section: a small mono line, a big plain title, an optional grey lead. */
export function SectionHead({ id, eyebrow, title, lead, centered = false }: SectionHeadProps) {
  return (
    <div className={centered ? styles.headCentered : styles.head}>
      <p className={`label ${styles.eyebrow}`}>{eyebrow}</p>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
    </div>
  );
}
