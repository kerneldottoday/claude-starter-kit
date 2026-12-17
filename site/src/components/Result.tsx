import { CATALOG } from "@/engine/catalog";
import type { Device } from "@/engine/device";
import { installSteps, returnCommand, SHELL_NAME } from "@/engine/install";
import { needsGit } from "@/engine/selection";
import { fill } from "@/engine/text";
import type { InstallStep, Os, Profile } from "@/engine/types";
import { localUrl } from "@/i18n/langs";
import { CONTACT_EMAIL, HANDBOOK_URL, OFFICIAL } from "@/site";
import { SendLink } from "./BeforeStart";
import { CopyBlock } from "./CopyBlock";
import { HelpLink } from "./HelpLink";
import { Rich } from "./Rich";
import { useText } from "./TextProvider";
import styles from "./Configurator.module.css";
import extras from "./Extras.module.css";

interface ResultProps {
  readonly profile: Profile;
  readonly prompt: string;
  readonly summary: readonly string[];
  readonly device: Device;
  readonly shareUrl: string;
}

interface InstallProps {
  readonly steps: readonly InstallStep[];
  readonly shell: string;
  readonly title: string;
  readonly os: Os;
}

function Install({ steps, shell, title, os }: InstallProps) {
  const { lang, result: t } = useText();
  const links = {
    terminal: localUrl(OFFICIAL.terminalGuide, lang),
    troubleshoot: localUrl(OFFICIAL.troubleshoot, lang),
    mail: `mailto:${CONTACT_EMAIL}`,
  };
  return (
    <article className={styles.part}>
      <h3 className={styles.partTitle}>
        <span className="step-num">A</span>
        {title}
      </h3>
      <ol className={styles.install}>
        {steps.map((s) => (
          <li key={s.title} className={s.optional ? styles.optional : undefined}>
            <strong>{s.title}</strong>
            {s.optional ? <span className={styles.badge}>{t.optional}</span> : null}
            <p className="muted">{s.note}</p>
            {s.command ? <CopyBlock label={shell} text={s.command} /> : null}
            <p className={extras.expect}>
              <span>{t.expect}</span>
              {s.expect}
            </p>
            <HelpLink os={os} step={s} />
          </li>
        ))}
      </ol>
      <p className={extras.help}>
        <Rich text={t.different.replace("{mail}", CONTACT_EMAIL)} links={links} />
      </p>
    </article>
  );
}

export function Result({ profile, prompt, summary, device, shareUrl }: ResultProps) {
  const { result: t, install, memoryPrompt } = useText();
  const steps = installSteps(profile.os, needsGit(CATALOG, profile.picks), profile.situation, install);
  const updating = profile.situation === "update";
  const shell = SHELL_NAME[profile.os];
  return (
    <div className={styles.result}>
      {device === "phone" ? (
        <article className={styles.part}>
          <h3 className={styles.partTitle}>{t.sendTitle}</h3>
          <SendLink url={shareUrl} lead={t.sendLead} />
        </article>
      ) : null}

      <Install steps={steps} shell={shell} title={t.installTitle[profile.situation]} os={profile.os} />

      <article className={styles.part}>
        <h3 className={styles.partTitle}>
          <span className="step-num">B</span>
          {t.pasteTitle}
        </h3>
        <p>{t.paste}</p>
        {t.promptNote ? <p className="muted">{t.promptNote}</p> : null}
        <CopyBlock label="Claude Code" text={prompt} tall petals />
      </article>

      <article className={styles.part}>
        <h3 className={styles.partTitle}>{t.bookTitle}</h3>
        <p>{t.book}</p>
        <a className="btn-secondary" href={HANDBOOK_URL} target="_blank" rel="noopener">
          {t.bookOpen}
        </a>
      </article>

      {updating ? null : (
        <article className={styles.part}>
          <h3 className={styles.partTitle}>
            <span className="step-num">C</span>
            {t.memoryTitle}
          </h3>
          <p>{t.memory}</p>
          <CopyBlock label={t.memoryLabel} text={memoryPrompt} />
        </article>
      )}

      <article className={styles.part}>
        <h3 className={styles.partTitle}>{t.doTitle}</h3>
        <ol className={styles.summary}>
          {summary.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
        <p className="muted">
          {t.explains} {updating ? t.keeps : t.halfHour}
        </p>
      </article>

      <article className={styles.part}>
        <h3 className={styles.partTitle}>{t.backTitle}</h3>
        <p>{fill(t.back, { shell })}</p>
        <CopyBlock label={shell} text={returnCommand(profile.os)} />
      </article>
    </div>
  );
}
