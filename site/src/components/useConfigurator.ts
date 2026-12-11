"use client";

import { useEffect, useMemo, useState } from "react";
import { ARCHETYPES } from "@/engine/archetypes";
import { CATALOG } from "@/engine/catalog";
import type { Device } from "@/engine/device";
import { buildPrompt } from "@/engine/prompt";
import { scoreQuiz, sanitizeName, type QuizAnswers } from "@/engine/quiz";
import { applyArchetype, initialPicks, normalizePicks, togglePick } from "@/engine/selection";
import { encodeShare, SHARE_PREFIX } from "@/engine/share";
import { startFrom, type Start } from "@/engine/start";
import { planSummary } from "@/engine/summary";
import type { ArchetypeId, Caution, Language, Level, Os, Plan, Profile, Shareable, Situation } from "@/engine/types";
import { SITE_URL } from "@/site";

export interface Settings {
  readonly os: Os;
  readonly plan: Plan;
  readonly language: Language;
  readonly caution: Caution;
  readonly level: Level;
  readonly situation: Situation;
  readonly name: string;
}

interface State {
  readonly settings: Settings;
  readonly archetype: ArchetypeId | null;
  readonly picks: readonly string[];
  /** false until the person picks their computer or we can see it: a phone must not put a guess in the link. */
  readonly osKnown: boolean;
}

const INITIAL: State = {
  settings: { os: "windows", plan: "pro", language: "en", caution: "careful", level: "new", situation: "fresh", name: "" },
  archetype: null,
  picks: initialPicks(CATALOG),
  osKnown: true,
};

function toShareable(state: State): Shareable {
  const { os, plan, language, caution, level, situation } = state.settings;
  return { os, plan, language, caution, level, situation, archetype: state.archetype, picks: state.picks };
}

/** The name never travels in a link: it starts empty on the computer that opens it. */
function toState(start: Start): State {
  const { archetype, picks, ...settings } = start.setup;
  return { settings: { ...settings, name: "" }, archetype, picks, osKnown: start.osKnown };
}

function readBrowser(): Start {
  const browser = { hash: window.location.hash, userAgent: navigator.userAgent, touchPoints: navigator.maxTouchPoints };
  return startFrom(browser, CATALOG, ARCHETYPES, toShareable(INITIAL));
}

/** All the page state. Everything derived (profile, prompt, summary, link) comes from the pure engine. */
export function useConfigurator() {
  const [state, setState] = useState<State>(INITIAL);
  const [device, setDevice] = useState<Device>("computer");
  const [touched, setTouched] = useState(false);
  const [fromLink, setFromLink] = useState(false);
  const [base, setBase] = useState(`${SITE_URL}/`);

  useEffect(() => {
    const start = readBrowser();
    setDevice(start.device);
    setBase(`${window.location.origin}${window.location.pathname}`);
    setState(toState(start));
    setFromLink(start.fromLink);
    setTouched(start.fromLink);
  }, []);

  const share = useMemo(() => encodeShare(toShareable(state), CATALOG, state.osKnown), [state]);

  /** Once the person has chosen something, the address follows: a reload or a sent link keeps the choices. */
  useEffect(() => {
    if (touched) window.history.replaceState(null, "", share);
  }, [touched, share]);

  /** A setup link pasted in this tab is loaded; a menu anchor (#faq) gives the address back to the choices. */
  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash.startsWith(SHARE_PREFIX)) {
        setState(toState(readBrowser()));
        setFromLink(true);
        setTouched(true);
      } else if (touched) {
        window.history.replaceState(null, "", share);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [touched, share]);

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

  const change = (update: (s: State) => State) => {
    setTouched(true);
    setState(update);
  };

  const setSetting = <K extends keyof Settings>(key: K, value: Settings[K]) =>
    change((s) => ({ ...s, settings: { ...s.settings, [key]: value }, osKnown: s.osKnown || key === "os" }));

  const chooseArchetype = (id: ArchetypeId) =>
    change((s) => ({ ...s, archetype: id, picks: applyArchetype(CATALOG, ARCHETYPES, id) }));

  const toggle = (id: string) => change((s) => ({ ...s, picks: togglePick(CATALOG, s.picks, id) }));

  const applyQuiz = (answers: QuizAnswers) =>
    change((s) => ({ ...s, ...scoreQuiz(answers, CATALOG, ARCHETYPES, s.settings.os) }));

  /** true = the plan or the experience is not the default one: the folded "More options" must be shown. */
  const extras = state.settings.plan !== INITIAL.settings.plan || state.settings.level !== INITIAL.settings.level;

  return { state, profile, prompt, summary, device, fromLink, extras, shareUrl: `${base}${share}`, setSetting, chooseArchetype, toggle, applyQuiz };
}
