"use client";

import { useEffect, useMemo, useState } from "react";
import { ARCHETYPES } from "@/engine/archetypes";
import { CATALOG } from "@/engine/catalog";
import { buildPrompt } from "@/engine/prompt";
import { scoreQuiz, sanitizeName, type QuizAnswers } from "@/engine/quiz";
import { applyArchetype, initialPicks, normalizePicks, togglePick } from "@/engine/selection";
import { planSummary } from "@/engine/summary";
import type { ArchetypeId, Caution, Language, Level, Os, Plan, Profile } from "@/engine/types";

export interface Settings {
  readonly os: Os;
  readonly plan: Plan;
  readonly language: Language;
  readonly caution: Caution;
  readonly level: Level;
  readonly name: string;
}

interface State {
  readonly settings: Settings;
  readonly archetype: ArchetypeId | null;
  readonly picks: readonly string[];
}

const INITIAL: State = {
  settings: { os: "windows", plan: "pro", language: "en", caution: "careful", level: "new", name: "" },
  archetype: null,
  picks: initialPicks(CATALOG),
};

function detectOs(): Os {
  return /Mac|iPhone|iPad/i.test(navigator.userAgent) ? "mac" : "windows";
}

/** All the page state. Everything derived (profile, prompt, summary) comes from the pure engine. */
export function useConfigurator() {
  const [state, setState] = useState<State>(INITIAL);

  useEffect(() => {
    const os = detectOs();
    setState((s) => ({ ...s, settings: { ...s.settings, os } }));
  }, []);

  const profile = useMemo<Profile>(
    () => ({
      ...state.settings,
      archetype: state.archetype,
      picks: normalizePicks(CATALOG, state.picks, state.settings.os),
      name: sanitizeName(state.settings.name),
    }),
    [state],
  );
  const prompt = useMemo(() => buildPrompt(profile, CATALOG, ARCHETYPES), [profile]);
  const summary = useMemo(() => planSummary(profile, CATALOG, ARCHETYPES), [profile]);

  const setSetting = <K extends keyof Settings>(key: K, value: Settings[K]) =>
    setState((s) => ({ ...s, settings: { ...s.settings, [key]: value } }));

  const chooseArchetype = (id: ArchetypeId) =>
    setState((s) => ({ ...s, archetype: id, picks: applyArchetype(CATALOG, ARCHETYPES, id) }));

  const toggle = (id: string) => setState((s) => ({ ...s, picks: togglePick(CATALOG, s.picks, id) }));

  const applyQuiz = (answers: QuizAnswers) => {
    const p = scoreQuiz(answers, CATALOG, ARCHETYPES);
    setState({
      settings: { os: p.os, plan: p.plan, language: p.language, caution: p.caution, level: p.level, name: p.name ?? "" },
      archetype: p.archetype,
      picks: p.picks,
    });
  };

  return { state, profile, prompt, summary, setSetting, chooseArchetype, toggle, applyQuiz };
}
