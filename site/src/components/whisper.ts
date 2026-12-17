const EVENT = "startite:whisper";

/** The crystal says one line in the corner of the page. Shown by Eggs.tsx. */
export function whisper(text: string): void {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: text }));
}

export function onWhisper(callback: (text: string) => void): () => void {
  const listen = (e: Event): void => {
    if (e instanceof CustomEvent && typeof e.detail === "string") callback(e.detail);
  };
  window.addEventListener(EVENT, listen);
  return () => window.removeEventListener(EVENT, listen);
}
