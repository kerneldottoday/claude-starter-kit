/** Wants things still: reduced motion asked for, or a data saver turned on. Browser only. */
export function prefersStill(): boolean {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
  return reduce || saveData;
}

/** Calls onChange(true) when the element comes into view, onChange(false) when it leaves. Returns the cleanup. */
export function watchInView(el: Element, onChange: (inView: boolean) => void): () => void {
  const io = new IntersectionObserver((entries) => {
    const entry = entries[0];
    if (entry) onChange(entry.isIntersecting);
  });
  io.observe(el);
  return () => io.disconnect();
}
