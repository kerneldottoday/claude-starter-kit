import { CATALOG } from "@/engine/catalog";
import { WATCH } from "@/engine/watch";
import { CONTACT_EMAIL, HANDBOOK_URL, OFFICIAL, REPO_URL, SUGGEST_URL } from "@/site";
import { GiantLogo } from "./GiantLogo";
import { MotionToggle } from "./MotionToggle";
import styles from "./Footer.module.css";

interface FooterLink {
  readonly label: string;
  readonly href: string;
}

const MAIN: readonly (readonly FooterLink[])[] = [
  [
    { label: "Your setup", href: "/#setup" },
    { label: "How it works", href: "/#understand" },
    { label: "Questions", href: "/#faq" },
  ],
  [
    { label: "Handbook", href: HANDBOOK_URL },
    { label: "Source code", href: REPO_URL },
    { label: "Suggest a tool", href: SUGGEST_URL },
  ],
];

const HELP: readonly FooterLink[] = [
  { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { label: "Install problems", href: OFFICIAL.troubleshoot },
  { label: "Uninstall Claude Code", href: OFFICIAL.uninstall },
];

const LEGAL: readonly FooterLink[] = [
  { label: "Legal & privacy", href: "/legal" },
  { label: "License", href: `${REPO_URL}/blob/main/LICENSE-CODE` },
  { label: "Security", href: `${REPO_URL}/blob/main/SECURITY.md` },
  { label: "GitHub", href: REPO_URL },
];

function formatDay(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

function LinkList({ links, className }: { readonly links: readonly FooterLink[]; readonly className: string | undefined }) {
  return (
    <ul className={className}>
      {links.map((l) => (
        <li key={l.label}>
          <a href={l.href}>{l.label}</a>
        </li>
      ))}
    </ul>
  );
}

/** A round stamp, like a certificate: the licence of the code, written around a circle. */
function OpenSourceBadge() {
  return (
    <svg className={styles.badge} viewBox="0 0 100 100" role="img" aria-label="Open source, MIT licence">
      <defs>
        <path id="ring" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
      </defs>
      <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <text className={styles.badgeRing}>
        {/* textLength = the circle's length (2π × 38), so the words meet exactly where they started. */}
        <textPath href="#ring" startOffset="0" textLength="238" lengthAdjust="spacing">
          OPEN SOURCE · OPEN SOURCE · OPEN SOURCE ·
        </textPath>
      </text>
      <text x="50" y="56" textAnchor="middle" className={styles.badgeCenter}>
        MIT
      </text>
    </svg>
  );
}

/** A black panel framed by a hairline: big links on the left, small columns on the right, the name huge at the bottom. */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.panel}>
        <div className={styles.inner}>
          <div className={styles.top}>
            <nav aria-label="Footer" className={styles.nav}>
              <p className={styles.label}>Navigation</p>
              <div className={styles.navCols}>
                {MAIN.map((col) => (
                  <LinkList key={col[0]?.label} links={col} className={styles.big} />
                ))}
              </div>
            </nav>
            <div className={styles.side}>
              <div>
                <p className={styles.label}>Verified</p>
                <ul className={styles.small}>
                  <li>Claude Code {WATCH.claudeCodeVersion}</li>
                  <li>{CATALOG.length} tools, each with its maker</li>
                  <li>Checked {formatDay(WATCH.checkedAt)}</li>
                </ul>
              </div>
              <div>
                <p className={styles.label}>Help</p>
                <LinkList links={HELP} className={styles.small} />
              </div>
              <div>
                <p className={styles.label}>Contribute</p>
                <LinkList
                  links={[
                    { label: "Suggest by email", href: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("A tool for Startite")}` },
                    { label: "Open an issue", href: SUGGEST_URL },
                  ]}
                  className={styles.small}
                />
              </div>
              <div>
                <p className={styles.label}>Made by</p>
                <ul className={styles.small}>
                  <li>Yankel, with Claude</li>
                </ul>
              </div>
            </div>
            <OpenSourceBadge />
          </div>
          <div className={styles.bottom}>
            <p>© {new Date().getFullYear()} Startite · Not affiliated with Anthropic. Claude and Claude Code are trademarks of Anthropic.</p>
            <LinkList links={LEGAL} className={styles.legal} />
            <MotionToggle />
          </div>
          <GiantLogo />
        </div>
      </div>
    </footer>
  );
}
