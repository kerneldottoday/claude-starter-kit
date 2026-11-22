"use client";

import { useEffect, useRef, useState } from "react";
import { QUESTIONS, type QuizAnswers } from "@/engine/quiz";
import type { Os } from "@/engine/types";
import styles from "./Configurator.module.css";

interface QuizDialogProps {
  readonly open: boolean;
  readonly initialOs: Os;
  readonly onClose: () => void;
  readonly onDone: (answers: QuizAnswers) => void;
}

const START: Omit<QuizAnswers, "os"> = {
  plan: "pro",
  language: "en",
  goals: [],
  tools: [],
  level: "new",
  caution: "careful",
  name: "",
};

/** The optional 2-minute quiz: one question per screen, then it ticks the boxes for you. */
export function QuizDialog({ open, initialOs, onClose, onDone }: QuizDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({ ...START, os: initialOs });

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setIndex(0);
      setAnswers({ ...START, os: initialOs });
      d.showModal();
    }
    if (!open && d.open) d.close();
  }, [open, initialOs]);

  const q = QUESTIONS[index];
  if (!q) return null;
  const isLast = index === QUESTIONS.length - 1;
  const value = answers[q.id];

  const setValue = (v: string) =>
    setAnswers((a) => {
      if (q.kind !== "multi") return { ...a, [q.id]: v };
      const list = a[q.id] as readonly string[];
      return { ...a, [q.id]: list.includes(v) ? list.filter((x) => x !== v) : [...list, v] };
    });

  return (
    <dialog ref={ref} className={styles.dialog} onClose={onClose} aria-labelledby="quiz-q">
      <p className="muted">
        Question {index + 1} of {QUESTIONS.length}
      </p>
      <h3 id="quiz-q" className={styles.quizQ}>
        {q.title}
      </h3>
      {q.kind === "text" ? (
        <input
          className={styles.text}
          type="text"
          maxLength={40}
          aria-labelledby="quiz-q"
          value={String(value)}
          onChange={(e) => setValue(e.target.value)}
        />
      ) : (
        <div className={styles.quizOptions} role={q.kind === "multi" ? "group" : "radiogroup"} aria-labelledby="quiz-q">
          {q.options.map((o) => {
            const checked = q.kind === "multi" ? (value as readonly string[]).includes(o.value) : value === o.value;
            return (
              <label key={o.value} className={checked ? styles.optOn : styles.opt}>
                <input type={q.kind === "multi" ? "checkbox" : "radio"} name={`quiz-${q.id}`} checked={checked} onChange={() => setValue(o.value)} />
                {o.label}
              </label>
            );
          })}
        </div>
      )}
      <div className={styles.quizNav}>
        <button type="button" className="btn-ghost" onClick={() => (index === 0 ? onClose() : setIndex(index - 1))}>
          {index === 0 ? "Cancel" : "Back"}
        </button>
        <button type="button" className="btn-primary" onClick={() => (isLast ? onDone(answers) : setIndex(index + 1))}>
          {isLast ? "See my setup" : "Next"}
        </button>
      </div>
    </dialog>
  );
}
