import { CONTACT_EMAIL, HANDBOOK_URL, KERNEL_URL, REPO_URL } from "@/site";
import { Mascot } from "./Mascot";
import styles from "./Sections.module.css";

interface Entry {
  readonly key: string;
  readonly label: string;
  readonly href: string;
}

const ENTRIES: readonly Entry[] = [
  { key: "setup", label: "/#setup", href: "/#setup" },
  { key: "howItWorks", label: "/#understand", href: "/#understand" },
  { key: "questions", label: "/#faq", href: "/#faq" },
  { key: "openSource", label: "github", href: REPO_URL },
  { key: "handbook", label: "handbook.pdf", href: HANDBOOK_URL },
  { key: "security", label: "SECURITY.md", href: `${REPO_URL}/blob/main/SECURITY.md` },
  { key: "help", label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { key: "madeBy", label: "Kernel", href: KERNEL_URL },
];

/** The brand on the left; on the right, every link written like a small settings file. */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.footerInner}`}>
        <div className={styles.footerBrand}>
          <p className={styles.footerName}>
            <Mascot size={28} />
            Startite
          </p>
          <p>A setup for Claude Code, made for your first day.</p>
          <p className={styles.legal}>
            Startite is independent and not affiliated with Anthropic. Claude and Claude Code are trademarks of Anthropic.
          </p>
        </div>
        <nav aria-label="Footer" className={styles.json}>
          <span aria-hidden="true">{"{"}</span>
          <ul>
            {ENTRIES.map((e, i) => (
              <li key={e.key}>
                <span className={styles.key}>{e.key}:</span>{" "}
                <a href={e.href}>&quot;{e.label}&quot;</a>
                {i < ENTRIES.length - 1 ? <span aria-hidden="true">,</span> : null}
              </li>
            ))}
          </ul>
          <span aria-hidden="true">{"}"}</span>
        </nav>
      </div>
    </footer>
  );
}
