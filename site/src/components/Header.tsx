import { HANDBOOK_URL, REPO_URL } from "@/site";
import { GithubMark } from "./GithubMark";
import { Mascot } from "./Mascot";
import styles from "./Header.module.css";

export function Logo() {
  return <Mascot size={26} />;
}

export function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.skip} href="#setup">
        Skip to the setup
      </a>
      <div className={`wrap ${styles.inner}`}>
        <a href="/" className={styles.brand} aria-label="Startite, home">
          <Logo />
          <span>Startite</span>
        </a>
        <nav aria-label="Main" className={styles.nav}>
          <a href="/#understand">How it works</a>
          <a href="/#faq">FAQ</a>
          <a href={HANDBOOK_URL}>Handbook</a>
        </nav>
        <div className={styles.end}>
          <a className={`btn-secondary ${styles.small}`} href={REPO_URL}>
            <GithubMark size={16} />
            GitHub
          </a>
          <a className={`btn-primary ${styles.small} ${styles.wide}`} href="/#setup">
            Start my setup
          </a>
        </div>
      </div>
    </header>
  );
}
