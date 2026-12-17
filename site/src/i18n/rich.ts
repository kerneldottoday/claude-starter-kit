/** A piece of a sentence: plain, bold, or a link named by its key. */
export interface RichPart {
  readonly text: string;
  readonly bold?: true;
  readonly link?: string;
}

const MARK = /\*\*(.+?)\*\*|\[([^\]]+)\]\((\w+)\)/g;

/**
 * Cuts "Read it on [GitHub](repo). **Bold** too." into its pieces, so a translator can place the link
 * where the language wants it. The address itself is never in the text, only its key.
 */
export function parseRich(text: string): readonly RichPart[] {
  const parts: RichPart[] = [];
  let at = 0;
  for (const m of text.matchAll(MARK)) {
    if (m.index > at) parts.push({ text: text.slice(at, m.index) });
    if (m[1] !== undefined) parts.push({ text: m[1], bold: true });
    else parts.push({ text: m[2] ?? "", link: m[3] ?? "" });
    at = m.index + m[0].length;
  }
  if (at < text.length) parts.push({ text: text.slice(at) });
  return parts;
}
