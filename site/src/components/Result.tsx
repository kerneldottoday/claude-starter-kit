import { CATALOG, STATUSLINE_COMMAND } from "@/engine/catalog";
import type { Device } from "@/engine/device";
import { installSteps, returnCommand, SHELL_NAME } from "@/engine/install";
import { MEMORY_IMPORT_PROMPT } from "@/engine/memoryPrompt";
import { needsGit } from "@/engine/selection";
import type { InstallStep, Profile, Situation } from "@/engine/types";
import { CONTACT_EMAIL, OFFICIAL } from "@/site";
import { SendLink } from "./BeforeStart";
import { CopyBlock } from "./CopyBlock";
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
}

const INSTALL_TITLE: Readonly<Record<Situation, string>> = {
  fresh: "Install Claude Code",
  installed: "Update Claude Code, then make your Claude folder",
  update: "Update Claude Code, then open your Claude folder",
};

function Install({ steps, shell, title }: InstallProps) {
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
            {s.optional ? <span className={styles.badge}>optional</span> : null}
            <p className="muted">{s.note}</p>
            {s.command ? <CopyBlock label={shell} text={s.command} /> : null}
            <p className={extras.expect}>
              <span>You should see</span>
              {s.expect}
            </p>
          </li>
        ))}
      </ol>
      <p className={extras.help}>
        Something looks different? Read Anthropic&apos;s <a href={OFFICIAL.terminalGuide}>terminal guide for beginners</a> and its{" "}
        <a href={OFFICIAL.troubleshoot}>install troubleshooting</a>, or write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </article>
  );
}

export function Result({ profile, prompt, summary, device, shareUrl }: ResultProps) {
  const steps = installSteps(profile.os, needsGit(CATALOG, profile.picks), profile.situation);
  const updating = profile.situation === "update";
  const shell = SHELL_NAME[profile.os];
  return (
    <div className={styles.result}>
      {device === "phone" ? (
        <article className={styles.part}>
          <h3 className={styles.partTitle}>First, send this to your computer</h3>
          <SendLink url={shareUrl} lead="The steps below are done on your computer. This link reopens the page there, with your choices." />
        </article>
      ) : null}

      <Install steps={steps} shell={shell} title={INSTALL_TITLE[profile.situation]} />

      {updating ? null : (
        <article className={styles.part}>
          <h3 className={styles.partTitle}>
            <span className="step-num">B</span>Optional: bring your ChatGPT memory
          </h3>
          <p>
            Paste this into ChatGPT (or Gemini). Read the answer, delete anything private, and keep it: Claude will ask for it.
          </p>
          <CopyBlock label="ChatGPT or Gemini" text={MEMORY_IMPORT_PROMPT} />
        </article>
      )}

      <article className={styles.part}>
        <h3 className={styles.partTitle}>
          <span className="step-num">{updating ? "B" : "C"}</span>Paste this into Claude
        </h3>
        <p>Claude is open in your Claude folder (step A). Paste everything, press Enter, and follow along.</p>
        <CopyBlock label="Claude Code" text={prompt} tall />
      </article>

      {profile.picks.includes("status-bar") ? (
        <article className={styles.part}>
          <h3 className={styles.partTitle}>
            <span className="step-num">{updating ? "C" : "D"}</span>Later: your status bar line
          </h3>
          <p>Leave this page open. Near the end, Claude asks you for this line: come back here, copy it and paste it into Claude.</p>
          <CopyBlock label="Claude Code" text={STATUSLINE_COMMAND} />
        </article>
      ) : null}

      <article className={styles.part}>
        <h3 className={styles.partTitle}>What Claude will do</h3>
        <ol className={styles.summary}>
          {summary.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
        <p className="muted">
          It explains each step in one line before doing it.{" "}
          {updating ? "Nothing in your folder is replaced without your yes." : "Plan about half an hour, questions included."}
        </p>
      </article>

      <article className={styles.part}>
        <h3 className={styles.partTitle}>Coming back another day</h3>
        <p>
          Open {shell}, paste this line and press Enter. Then type RESUME HOME-BASE. It is also written in START-HERE.txt, in your Claude
          folder.
        </p>
        <CopyBlock label={shell} text={returnCommand(profile.os)} />
      </article>
    </div>
  );
}
