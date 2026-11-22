import { HANDBOOK_URL, REPO_URL } from "@/site";
import styles from "./Header.module.css";

export function Logo() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <rect width="28" height="28" rx="8" fill="var(--accent)" />
      <path d="M8 9l5 5-5 5" stroke="var(--night)" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="15" y="17.5" width="6" height="2.6" rx="1.3" fill="var(--night)" />
    </svg>
  );
}

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.inner}`}>
        <a href="#" className={styles.brand} aria-label="Promptite, home">
          <Logo />
          <span>Promptite</span>
        </a>
        <nav aria-label="Main" className={styles.nav}>
          <a href="#understand">How it works</a>
          <a href="#faq">FAQ</a>
          <a href={HANDBOOK_URL}>Handbook</a>
          <a href={REPO_URL}>GitHub</a>
        </nav>
      </div>
    </header>
  );
}
