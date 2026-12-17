import type { Language } from "@/engine/types";
import { frenchSpaces } from "./build";
import { DE_APP } from "./de/app";
import { DE_PAGE } from "./de/page";
import { EN_APP, type AppText } from "./en/app";
import { EN_PAGE, type PageText } from "./en/page";
import { ES_APP } from "./es/app";
import { ES_PAGE } from "./es/page";
import { FR_APP } from "./fr/app";
import { FR_PAGE } from "./fr/page";

export interface SiteText {
  /** Drawn once on the server. */
  readonly page: PageText;
  /** Used by the live parts: handed to the browser by TextProvider. */
  readonly app: AppText;
}

/**
 * The four languages. Server side only: a "use client" file that imported this would send all four to every visitor.
 * Live components read theirs with useText() instead.
 */
export const TEXTS: Readonly<Record<Language, SiteText>> = {
  en: { page: EN_PAGE, app: EN_APP },
  fr: { page: frenchSpaces(FR_PAGE), app: frenchSpaces(FR_APP) },
  es: { page: ES_PAGE, app: ES_APP },
  de: { page: DE_PAGE, app: DE_APP },
};
