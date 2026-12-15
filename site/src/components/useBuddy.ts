import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { watchInView } from "./motion";
import type { BuddySize } from "./TokenBuddy";

const KEY = "startite-buddy";
/** From this width, the profiles leave room for the whole card (Configurator.module.css, .archetypes). Below, it comes folded. */
const ROOMY = "(min-width: 1000px)";

function wasClosed(): boolean {
  try {
    return window.localStorage.getItem(KEY) === "closed";
  } catch {
    return false;
  }
}

function remember(closed: boolean): void {
  try {
    if (closed) window.localStorage.setItem(KEY, "closed");
    else window.localStorage.removeItem(KEY);
  } catch {
    // Storage refused (private mode): the choice still holds for this visit.
  }
}

export interface Buddy {
  /** On the page right now: called, not closed, and step 2 is on screen. */
  readonly shown: boolean;
  readonly open: boolean;
  readonly size: BuddySize;
  readonly setSize: (size: BuddySize) => void;
  /** A profile was clicked: come, unless the person closed it before. */
  readonly greet: () => void;
  /** The person asks for it: come, and forget that it was closed. */
  readonly call: () => void;
  readonly fold: () => void;
  readonly close: () => void;
}

/** When the mascot's card shows, and how big. `section` = the whole step; `profiles` = the row of profile buttons. */
export function useBuddy(section: RefObject<HTMLElement | null>, profiles: RefObject<HTMLElement | null>): Buddy {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<BuddySize>("full");
  const [inView, setInView] = useState(false);
  /** Closed during this visit: holds even when the browser refuses to store anything. */
  const closed = useRef(false);

  useEffect(() => {
    const step = section.current;
    const row = profiles.current;
    if (!step || !row) return;
    const unwatchStep = watchInView(step, setInView);
    // The profiles have left the screen: the person is reading the tools, so the card makes itself small.
    const unwatchRow = watchInView(row, (seen) => {
      if (!seen) setSize("slim");
    });
    return () => {
      unwatchStep();
      unwatchRow();
    };
  }, [section, profiles]);

  const greet = useCallback(() => {
    if (closed.current || wasClosed()) return;
    setOpen(true);
    setSize(window.matchMedia(ROOMY).matches ? "full" : "slim");
  }, []);
  const call = useCallback(() => {
    closed.current = false;
    remember(false);
    setOpen(true);
    setSize("full");
  }, []);
  const close = useCallback(() => {
    closed.current = true;
    remember(true);
    setOpen(false);
  }, []);
  const fold = useCallback(() => setSize("slim"), []);

  return { shown: open && inView, open, size, setSize, greet, call, fold, close };
}
