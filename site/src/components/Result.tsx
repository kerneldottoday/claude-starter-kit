import { installSteps } from "@/engine/install";
import { MEMORY_IMPORT_PROMPT } from "@/engine/memoryPrompt";
import type { Profile } from "@/engine/types";
import { CopyBlock } from "./CopyBlock";
import styles from "./Configurator.module.css";

interface ResultProps {
  readonly profile: Profile;
  readonly prompt: string;
  readonly summary: readonly string[];
}

export function Result({ profile, prompt, summary }: ResultProps) {
  const steps = installSteps(profile.os);
  const shell = profile.os === "mac" ? "Terminal" : "PowerShell";
  return (
    <div className={`wrap ${styles.result}`}>
      <article className={styles.part}>
        <h3 className={styles.partTitle}>
          <span className="step-num">A</span>Install Claude Code
        </h3>
        <ol className={styles.install}>
          {steps.map((s) => (
            <li key={s.title} className={s.optional ? styles.optional : undefined}>
              <strong>{s.title}</strong>
              {s.optional ? <span className={styles.badge}>optional</span> : null}
              <p className="muted">{s.note}</p>
              {s.command ? <CopyBlock label={shell} text={s.command} /> : null}
            </li>
          ))}
        </ol>
      </article>

      <article className={styles.part}>
        <h3 className={styles.partTitle}>
          <span className="step-num">B</span>Optional: bring your ChatGPT memory
        </h3>
        <p>
          Paste this into ChatGPT (or Gemini). Read the answer, delete anything private, and keep it: Claude will ask for it.
        </p>
        <CopyBlock label="ChatGPT or Gemini" text={MEMORY_IMPORT_PROMPT} />
      </article>

      <article className={styles.part}>
        <h3 className={styles.partTitle}>
          <span className="step-num">C</span>Paste this into Claude
        </h3>
        <p>Claude is open in your Claude folder (step A). Paste everything, press Enter, and follow along.</p>
        <CopyBlock label="Claude Code" text={prompt} tall />
      </article>

      <article className={styles.part}>
        <h3 className={styles.partTitle}>What Claude will do</h3>
        <ol className={styles.summary}>
          {summary.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
        <p className="muted">It explains each step in one line before doing it. About 15 minutes, interview included.</p>
      </article>
    </div>
  );
}
