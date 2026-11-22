import { HANDBOOK_URL, KERNEL_URL, REPO_URL } from "@/site";
import styles from "./Sections.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <nav aria-label="Footer" className={styles.footerNav}>
        <a href={REPO_URL}>open source</a>
        <a href={HANDBOOK_URL}>handbook (PDF)</a>
        <a href={`${REPO_URL}/blob/main/SECURITY.md`}>security</a>
        <a href={KERNEL_URL}>made by Kernel</a>
      </nav>
      <p>
        Promptite is independent and not affiliated with Anthropic. Claude and Claude Code are trademarks of Anthropic.
      </p>
    </footer>
  );
}
