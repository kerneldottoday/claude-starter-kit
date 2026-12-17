import { Fragment } from "react";
import { parseRich } from "@/i18n/rich";

interface RichProps {
  readonly text: string;
  /** The address behind each [label](key). */
  readonly links?: Readonly<Record<string, string>>;
}

/** A sentence with bold words and links, placed where each language wants them. */
export function Rich({ text, links = {} }: RichProps) {
  return parseRich(text).map((part, i) => {
    if (part.bold) return <strong key={i}>{part.text}</strong>;
    if (part.link === undefined) return <Fragment key={i}>{part.text}</Fragment>;
    const href = links[part.link];
    if (href === undefined) throw new Error(`no address for the link "${part.link}"`);
    return (
      <a key={i} href={href}>
        {part.text}
      </a>
    );
  });
}
