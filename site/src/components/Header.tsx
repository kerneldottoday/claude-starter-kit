import { HANDBOOK_URL, REPO_URL } from "@/site";
import { Mascot } from "./Mascot";
import styles from "./Header.module.css";

export function Logo() {
  return <Mascot size={30} />;
}

export function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.skip} href="#setup">
        Skip to the setup
      </a>
      <div className={`wrap ${styles.inner}`}>
        <a href="/" className={styles.brand} aria-label="Promptite, home">
          <Logo />
          <span>Promptite</span>
        </a>
        <nav aria-label="Main" className={styles.nav}>
          <a href="/#understand">How it works</a>
          <a href="/#faq">FAQ</a>
          <a href={HANDBOOK_URL} className={styles.wide}>Handbook</a>
          <a href={REPO_URL}>GitHub</a>
        </nav>
      </div>
    </header>
  );
}
