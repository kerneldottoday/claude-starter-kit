"use client";

import { useEffect, useMemo, useState } from "react";
import { ARCHETYPES } from "@/engine/archetypes";
import { CATALOG } from "@/engine/catalog";
import type { Device } from "@/engine/device";
import { buildPrompt } from "@/engine/prompt";
import { scoreQuiz, sanitizeName, type QuizAnswers } from "@/engine/quiz";
import { handPicked, initialPicks, normalizePicks, toggleArchetype, toggleByHand } from "@/engine/selection";
import { encodeShare, isSwitch, SHARE_PREFIX } from "@/engine/share";
import { startFrom, type Start } from "@/engine/start";
import { planSummary } from "@/engine/summary";
import type { ArchetypeId, Caution, Language, Level, Os, Plan, Profile, Shareable, Situation } from "@/engine/types";
import { pathOf } from "@/i18n/langs";
import { SITE_URL } from "@/site";
import { useSite } from "./TextProvider";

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
  readonly archetypes: readonly ArchetypeId[];
  readonly picks: readonly string[];
  /** The boxes the person ticked themselves: turning a profile off never takes them away. */
  readonly byHand: readonly string[];
  /** false until the person picks their computer or we can see it: a phone must not put a guess in the link. */
  readonly osKnown: boolean;
}

/** Claude talks in the language of the page until the person says otherwise. */
const initial = (language: Language): State => ({
  settings: { os: "windows", plan: "pro", language, caution: "careful", level: "new", situation: "fresh", name: "" },
  archetypes: [],
  picks: initialPicks(CATALOG),
  byHand: [],
  osKnown: true,
});
const DEFAULTS = initial("en").settings;

function toShareable(state: State): Shareable {
  const { os, plan, language, caution, level, situation } = state.settings;
  return { os, plan, language, caution, level, situation, archetypes: state.archetypes, picks: state.picks };
}

/** The name never travels in a link: it starts empty on the computer that opens it. */
function toState(start: Start): State {
  const { archetypes, picks, ...settings } = start.setup;
  const byHand = handPicked(CATALOG, ARCHETYPES, archetypes, picks);
  return { settings: { ...settings, name: "" }, archetypes, picks, byHand, osKnown: start.osKnown };
}

function readBrowser(language: Language): Start {
  const browser = { hash: window.location.hash, userAgent: navigator.userAgent, touchPoints: navigator.maxTouchPoints };
  return startFrom(browser, CATALOG, ARCHETYPES, toShareable(initial(language)));
}

/** All the page state. Everything derived (profile, prompt, summary, link) comes from the pure engine. */
export function useConfigurator() {
  const { t, catalog, archetypes } = useSite();
  const { lang } = t;
  const [state, setState] = useState<State>(() => initial(lang));
  const [device, setDevice] = useState<Device>("computer");
  const [touched, setTouched] = useState(false);
  const [fromLink, setFromLink] = useState(false);
  const [base, setBase] = useState(`${SITE_URL}${pathOf(lang)}`);

  useEffect(() => {
    const start = readBrowser(lang);
    const own = isSwitch(window.location.hash);
    setDevice(start.device);
    setBase(`${window.location.origin}${window.location.pathname}`);
    setState(toState(start));
    setFromLink(start.fromLink && !own);
    setTouched(start.fromLink);
  }, [lang]);

  const share = useMemo(() => encodeShare(toShareable(state), CATALOG, state.osKnown), [state]);

  /** Once the person has chosen something, the address follows: a reload or a sent link keeps the choices. */
  useEffect(() => {
    if (touched) window.history.replaceState(null, "", share);
  }, [touched, share]);

  /** A setup link pasted in this tab is loaded; a menu anchor (#faq) gives the address back to the choices. */
  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash.startsWith(SHARE_PREFIX)) {
        setState(toState(readBrowser(lang)));
        setFromLink(true);
        setTouched(true);
      } else if (touched) {
        window.history.replaceState(null, "", share);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [touched, share, lang]);

  const profile = useMemo<Profile>(
    () => ({
      ...state.settings,
      archetypes: state.archetypes,
      picks: normalizePicks(CATALOG, state.picks, state.settings.os),
      name: sanitizeName(state.settings.name),
    }),
    [state],
  );
  const prompt = useMemo(() => buildPrompt(profile, CATALOG, ARCHETYPES), [profile]);
  const summary = useMemo(() => planSummary(profile, catalog, archetypes, t.summary), [profile, catalog, archetypes, t]);

  const change = (update: (s: State) => State) => {
    setTouched(true);
    setState(update);
  };

  const setSetting = <K extends keyof Settings>(key: K, value: Settings[K]) =>
    change((s) => ({ ...s, settings: { ...s.settings, [key]: value }, osKnown: s.osKnown || key === "os" }));

  const chooseArchetype = (id: ArchetypeId) => change((s) => ({ ...s, ...toggleArchetype(CATALOG, ARCHETYPES, s, id) }));

  const toggle = (id: string) => change((s) => ({ ...s, ...toggleByHand(CATALOG, s, id) }));

  /** The quiz starts again from its own answers: what it ticks is explained by its profiles and its questions, not by hand. */
  const applyQuiz = (answers: QuizAnswers) =>
    change((s) => {
      const result = scoreQuiz(answers, CATALOG, ARCHETYPES, s.settings.os);
      return { ...s, ...result, byHand: handPicked(CATALOG, ARCHETYPES, result.archetypes, result.picks) };
    });

  /** true = the plan or the experience is not the default one: the folded "More options" must be shown. */
  const extras = state.settings.plan !== DEFAULTS.plan || state.settings.level !== DEFAULTS.level;

  return { state, profile, prompt, summary, device, fromLink, extras, shareUrl: `${base}${share}`, setSetting, chooseArchetype, toggle, applyQuiz };
}
