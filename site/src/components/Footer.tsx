import { CONTACT_EMAIL, HANDBOOK_URL, KERNEL_URL, REPO_URL } from "@/site";
import { Mascot } from "./Mascot";
import styles from "./Sections.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.footerInner}`}>
        <div className={styles.footerBrand}>
          <Mascot size={34} />
          <p>
            Startite is independent and not affiliated with Anthropic. Claude and Claude Code are trademarks of Anthropic.
          </p>
        </div>
        <nav aria-label="Footer" className={styles.footerNav}>
          <div>
            <h2>Get started</h2>
            <a href="/#setup">your setup</a>
            <a href="/#understand">how it works</a>
            <a href="/#faq">questions</a>
          </div>
          <div>
            <h2>Project</h2>
            <a href={REPO_URL}>open source</a>
            <a href={HANDBOOK_URL}>handbook (PDF)</a>
            <a href={`${REPO_URL}/blob/main/SECURITY.md`}>security</a>
            <a href={`mailto:${CONTACT_EMAIL}`}>help: {CONTACT_EMAIL}</a>
            <a href={KERNEL_URL}>made by Kernel</a>
          </div>
        </nav>
      </div>
    </footer>
  );
}
