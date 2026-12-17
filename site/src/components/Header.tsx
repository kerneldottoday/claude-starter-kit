import type { Language } from "@/engine/types";
import { pathOf, type PagePath } from "@/i18n/langs";
import { TEXTS } from "@/i18n/texts";
import { HANDBOOK_URL, REPO_URL } from "@/site";
import { GithubMark } from "./GithubMark";
import { LangMenu } from "./LangMenu";
import { Mascot } from "./Mascot";
import styles from "./Header.module.css";

export function Logo() {
  return <Mascot size={26} />;
}

interface HeaderProps {
  readonly lang: Language;
  readonly page?: PagePath;
}

export function Header({ lang, page = "" }: HeaderProps) {
  const t = TEXTS[lang].page.header;
  const home = pathOf(lang);
  return (
    <header className={styles.header}>
      <a className={styles.skip} href="#setup">
        {t.skip}
      </a>
      <div className={`wrap ${styles.inner}`}>
        <a href={home} className={styles.brand} aria-label={t.home}>
          <Logo />
          <span>Startite</span>
        </a>
        <nav aria-label={t.nav} className={styles.nav}>
          <a href={`${home}#understand`}>{t.how}</a>
          <a href={`${home}#faq`}>{t.faq}</a>
          <a href={HANDBOOK_URL}>{t.handbook}</a>
        </nav>
        <div className={styles.end}>
          <LangMenu lang={lang} page={page} label={t.language} />
          <a className={`btn-secondary ${styles.small} ${styles.github}`} href={REPO_URL} aria-label="GitHub">
            <GithubMark size={16} />
            <span>GitHub</span>
          </a>
          <a className={`btn-primary ${styles.small} ${styles.wide}`} href={`${home}#setup`}>
            {t.start}
          </a>
        </div>
      </div>
    </header>
  );
}
