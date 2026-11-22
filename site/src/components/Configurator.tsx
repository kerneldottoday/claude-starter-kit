"use client";

import { useRef, useState } from "react";
import { AboutYou } from "./AboutYou";
import { ToolPicker } from "./ToolPicker";
import { Result } from "./Result";
import { QuizDialog } from "./QuizDialog";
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
      <section id="setup" className="section" aria-labelledby="step1">
        <div className="wrap">
          <h2 id="step1" className="section-title">
            <span className="step-num">1.</span>Tell us about you
          </h2>
          <AboutYou settings={c.state.settings} onChange={c.setSetting} />
          <p className={styles.quizHint}>
            Not sure what you need?{" "}
            <button type="button" className={styles.linkButton} onClick={() => setQuizOpen(true)}>
              Take the 2-minute quiz <span aria-hidden="true">→</span>
            </button>{" "}
            and we tick the boxes for you.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="step2" ref={pickerRef}>
        <div className="wrap">
          <h2 id="step2" className="section-title">
            <span className="step-num">2.</span>Pick what you want Claude to do
          </h2>
          <ToolPicker os={c.state.settings.os} archetype={c.state.archetype} picks={c.profile.picks} onArchetype={c.chooseArchetype} onToggle={c.toggle} />
        </div>
      </section>

      <section className={styles.step3} aria-labelledby="step3">
        <div className={styles.band}>
          <div className={`wrap ${styles.center}`}>
            <h2 id="step3" className={`section-title ${styles.bandTitle}`}>
              <span className="step-num">3.</span>Get your Promptite
            </h2>
            <button type="button" className={`btn-primary ${styles.bigCta}`} onClick={reveal} aria-expanded={revealed} aria-controls="result">
              Get your Promptite
            </button>
            <p className={styles.recap}>
              {c.profile.picks.length} tools · {c.state.settings.os === "mac" ? "Mac" : "Windows"} · works with Claude Pro, Max and Ultra
            </p>
          </div>
        </div>
        {revealed ? (
          <div id="result" ref={resultRef} tabIndex={-1} className={styles.resultWrap}>
            <Result profile={c.profile} prompt={c.prompt} summary={c.summary} />
          </div>
        ) : null}
      </section>

      <QuizDialog
        open={quizOpen}
        initialOs={c.state.settings.os}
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
