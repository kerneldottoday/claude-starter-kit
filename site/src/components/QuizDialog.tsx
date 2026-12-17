"use client";

import { useEffect, useRef, useState } from "react";
import { QUESTIONS, type QuizAnswers } from "@/engine/quiz";
import { fill } from "@/engine/text";
import { useText } from "./TextProvider";
import styles from "./Configurator.module.css";

interface QuizDialogProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly onDone: (answers: QuizAnswers) => void;
}

const START: QuizAnswers = { goals: [], tools: [] };

/** The optional quiz: two questions, one per screen, then it ticks the boxes for you. */
export function QuizDialog({ open, onClose, onDone }: QuizDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const t = useText().quiz;
  const [answers, setAnswers] = useState<QuizAnswers>(START);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setIndex(0);
      setAnswers(START);
      d.showModal();
    }
    if (!open && d.open) d.close();
  }, [open]);

  const q = QUESTIONS[index];
  if (!q) return null;
  const isLast = index === QUESTIONS.length - 1;
  const chosen = answers[q.id];
  const words = t[q.id];

  const toggle = (v: string) =>
    setAnswers((a) => {
      const list = a[q.id];
      return { ...a, [q.id]: list.includes(v) ? list.filter((x) => x !== v) : [...list, v] };
    });

  return (
    <dialog ref={ref} className={styles.dialog} onClose={onClose} aria-labelledby="quiz-q">
      <p className="muted">
        {fill(t.count, { n: index + 1, total: QUESTIONS.length })}
      </p>
      <h3 id="quiz-q" className={styles.quizQ}>
        {words.title}
      </h3>
      <div className={styles.quizOptions} role="group" aria-labelledby="quiz-q">
        {q.options.map((o) => {
          const checked = chosen.includes(o.value);
          return (
            <label key={o.value} className={checked ? styles.optOn : styles.opt}>
              <input type="checkbox" name={`quiz-${q.id}`} checked={checked} onChange={() => toggle(o.value)} />
              {words.options[o.value]}
            </label>
          );
        })}
      </div>
      <div className={styles.quizNav}>
        <button type="button" className="btn-ghost" onClick={() => (index === 0 ? onClose() : setIndex(index - 1))}>
          {index === 0 ? t.cancel : t.back}
        </button>
        <button type="button" className="btn-primary" onClick={() => (isLast ? onDone(answers) : setIndex(index + 1))}>
          {isLast ? t.done : t.next}
        </button>
      </div>
    </dialog>
  );
}
