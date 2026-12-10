"use client";

import { useRef, useState } from "react";
import { AboutYou } from "./AboutYou";
import { BeforeStart } from "./BeforeStart";
import { ToolPicker } from "./ToolPicker";
import { Result } from "./Result";
import { QuizDialog } from "./QuizDialog";
import { SectionHead } from "./SectionHead";
import { useConfigurator } from "./useConfigurator";
import styles from "./Configurator.module.css";

export function Configurator() {
  const c = useConfigurator();
  const [revealed, setRevealed] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const pickerRef = useRef<HTMLElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const reveal = () => {
    setRevealed(true);
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  return (
    <>
      <section id="setup" className="section" data-tone="blue" aria-labelledby="step1">
        <div className="wrap">
          <SectionHead id="step1" badge="1" eyebrow="Step 1" title="Tell us about you." />
          <BeforeStart device={c.device} shareUrl={c.shareUrl} />
          {c.fromLink ? (
            <p className={styles.fromLink} role="status">
              <strong>These choices come from a link.</strong> Check them before you go on: your computer, then the boxes in step 2.
            </p>
          ) : null}
          <AboutYou settings={c.state.settings} onPhone={c.device === "phone"} extras={c.extras} onChange={c.setSetting} />
          <p className={styles.quizHint}>
            Not sure what you need?{" "}
            <button type="button" className={styles.linkButton} onClick={() => setQuizOpen(true)}>
              Answer 2 questions <span aria-hidden="true">→</span>
            </button>{" "}
            and we tick the boxes for you.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="step2" ref={pickerRef}>
        <div className="wrap">
          <SectionHead id="step2" badge="2" eyebrow="Step 2" title="Pick what you want Claude to do." />
          <ToolPicker os={c.state.settings.os} archetype={c.state.archetype} picks={c.profile.picks} onArchetype={c.chooseArchetype} onToggle={c.toggle} />
        </div>
      </section>

      <section className="section" data-tone="green" aria-labelledby="step3">
        <div className="wrap">
          <SectionHead id="step3" badge="3" eyebrow="Step 3" title="Get your Startite." />
          <div className={styles.go}>
            <button type="button" className={`btn-primary ${styles.bigCta}`} onClick={reveal} aria-expanded={revealed} aria-controls="result">
              Show my prompt
            </button>
            <p className={styles.recap}>
              {c.profile.picks.length} tools · {c.state.settings.os === "mac" ? "Mac" : "Windows"} · works with Claude Pro, Max and Ultra
            </p>
          </div>
          {revealed ? (
            <div id="result" ref={resultRef} tabIndex={-1} className={styles.resultWrap}>
              <Result profile={c.profile} prompt={c.prompt} summary={c.summary} device={c.device} shareUrl={c.shareUrl} />
            </div>
          ) : null}
        </div>
      </section>

      <QuizDialog
        open={quizOpen}
        onClose={() => setQuizOpen(false)}
        onDone={(answers) => {
          c.applyQuiz(answers);
          setQuizOpen(false);
          pickerRef.current?.scrollIntoView({ block: "start" });
        }}
      />
    </>
  );
}
