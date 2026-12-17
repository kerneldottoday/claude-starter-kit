import { useRef } from "react";
import { chosenArchetypes, MAX_ARCHETYPES } from "@/engine/archetypes";
import { CATALOG, DIRECTORY_URL } from "@/engine/catalog";
import { OS_NAME } from "@/engine/install";
import { makerColor } from "@/engine/makerColors";
import { tipsTheScale } from "@/engine/eggs";
import { fill } from "@/engine/text";
import { tokensIn, weigh } from "@/engine/weight";
import { formatDay } from "@/i18n/dates";
import type { AppText } from "@/i18n/en/app";
import { localUrl } from "@/i18n/langs";
import { rain } from "./fx";
import { GithubMark } from "./GithubMark";
import { Rich } from "./Rich";
import { useSite } from "./TextProvider";
import { TokenBuddy } from "./TokenBuddy";
import { useBuddy } from "./useBuddy";
import { whisper } from "./whisper";
import type { ArchetypeId, CatalogItem, Language, Os } from "@/engine/types";
import styles from "./Configurator.module.css";

interface ToolPickerProps {
  readonly os: Os;
  readonly archetypes: readonly ArchetypeId[];
  readonly picks: readonly string[];
  readonly onArchetype: (id: ArchetypeId) => void;
  readonly onToggle: (id: string) => void;
}

function checkedOn(iso: string | null, t: AppText): string {
  return iso ? fill(t.picker.verified, { date: formatDay(iso, t.dates) }) : t.picker.notVerified;
}

/** Who makes the tool, in two or three words, shown on every card. */
function originLabel(item: CatalogItem, t: AppText["picker"]): string {
  if (item.origin === "community") return fill(t.byCommunity, { maker: item.by ?? "" });
  const maker = item.origin === "anthropic" ? "Anthropic" : item.origin === "startite" ? "Startite" : (item.by ?? "");
  return fill(t.by, { maker });
}

/** French puts a space before the colon. */
const colon = (label: string, lang: Language): string => `${label}${lang === "fr" ? "\u00a0" : ""}:`;

/** The maker's colour as a small dot; a hollow ring for a community tool. Decoration only: the words say who makes it. */
function MakerDot({ color }: { readonly color: string | null }) {
  return color === null ? (
    <span className={styles.makerRing} aria-hidden="true" />
  ) : (
    <span className={styles.makerDot} style={{ backgroundColor: color }} aria-hidden="true" />
  );
}

export function ToolPicker({ os, archetypes, picks, onArchetype, onToggle }: ToolPickerProps) {
  const { t: text, catalog, archetypes: profiles, categories } = useSite();
  const t = text.picker;
  const missing = catalog.filter((i) => !i.os.includes(os));
  const chosen = chosenArchetypes(archetypes, profiles);
  const full = chosen.length >= MAX_ARCHETYPES;
  const wanted = chosen.flatMap((a) => a.suggests ?? []);
  const suggested = catalog.filter((i) => wanted.includes(i.id) && i.os.includes(os) && !picks.includes(i.id));
  const root = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const buddy = useBuddy(root, row);
  const toggle = (id: string) => {
    buddy.fold();
    if (!picks.includes(id) && tipsTheScale(picks.length, catalog.length - missing.length)) whisper(text.eggs.heavy);
    onToggle(id);
  };
  const choose = (id: ArchetypeId) => {
    const on = archetypes.includes(id);
    if (id === "neo" && on) whisper(text.eggs.cypher);
    if (id === "neo" && !on && !full) rain();
    onArchetype(id);
    buddy.greet();
  };
  return (
    <div ref={root} className={buddy.shown ? styles.withBuddy : undefined}>
      <div ref={row} className={styles.archetypes} role="group" aria-label={t.profiles}>
        <span className="muted">{colon(t.profiles, text.lang)}</span>
        {profiles.map((a) => {
          const on = archetypes.includes(a.id);
          return (
            <button
              key={a.id}
              type="button"
              className={on ? styles.chipOn : full ? styles.chipOff : styles.chip}
              aria-pressed={on}
              aria-disabled={full && !on}
              title={a.tagline}
              data-neo={a.id === "neo" ? "" : undefined}
              onClick={() => choose(a.id)}
            >
              {a.name}
            </button>
          );
        })}
      </div>
      <p className={styles.tagline} aria-live="polite">
        {chosen.length === 0 ? fill(t.upTo, { n: MAX_ARCHETYPES }) : null}
        {chosen.map((a) => (
          <span key={a.id} className={styles.taglineLine}>
            <strong>{a.name}.</strong> {a.tagline}
          </span>
        ))}
        {full ? <span className={styles.taglineLine}>{fill(t.full, { n: MAX_ARCHETYPES })}</span> : null}
      </p>
      {chosen.length > 0 && !buddy.open ? (
        <p className={styles.suggest}>
          {fill(t.weight, { tokens: tokensIn(weigh(CATALOG, picks).total, text.speech.decimal) })}{" "}
          <button type="button" className={styles.linkButton} onClick={buddy.call}>
            {t.weightAsk}
          </button>
        </p>
      ) : null}
      {buddy.shown ? <TokenBuddy
          picks={picks}
          size={buddy.size}
          onSize={buddy.setSize}
          onClose={() => {
            buddy.close();
            // The card takes the keyboard focus away with it: give it back to the profile that is lit.
            row.current?.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus({ preventScroll: true });
          }}
        /> : null}
      {suggested.map((item) => (
        <p key={item.id} className={styles.suggest}>
          {fill(t.suggest, { name: item.name, by: item.by ?? "" })}{" "}
          <button type="button" className={styles.linkButton} onClick={() => toggle(item.id)}>
            {fill(t.add, { name: item.name })}
          </button>
        </p>
      ))}

      <p className={styles.whyFew}>
        <strong>{t.whyFew.title}</strong> {t.whyFew.body}
      </p>
      <div className={styles.grid}>
        {categories.map((cat) => {
          const items = catalog.filter((i) => i.category === cat.id && i.os.includes(os));
          if (items.length === 0) return null;
          return (
            <fieldset key={cat.id} className={styles.category}>
              <legend className={styles.catTitle}>{cat.title}</legend>
              {cat.id === "community" ? (
                <p className={styles.catNote}>
                  {t.community}
                </p>
              ) : null}
              {items.map((item) => (
                <label key={item.id} className={item.locked ? styles.toolLocked : styles.tool} title={item.blurb}>
                  {item.locked ? (
                    <span className={styles.lockBox} aria-hidden="true">
                      ✓
                    </span>
                  ) : (
                    <input type="checkbox" checked={picks.includes(item.id)} onChange={() => toggle(item.id)} />
                  )}
                  <span>
                    <span className={styles.toolName}>
                      {item.name}
                      {item.locked ? <span className={styles.always}>🔒 {t.always}</span> : null}
                    </span>
                    <span className={styles.toolBlurb}>{item.blurb}</span>
                    <span className={styles.toolMeta}>
                      <span className={item.origin === "community" ? styles.originCommunity : styles.origin}>
                        {item.repo ? (
                          <a className={styles.repoMark} href={item.repo} aria-label={fill(t.onGithub, { maker: item.by ?? "" })}>
                            <GithubMark size={12} />
                          </a>
                        ) : (
                          <MakerDot color={makerColor(item)} />
                        )}
                        {originLabel(item, t)}
                      </span>
                      {item.kind === "skill" ? <span className={styles.kind}>{t.skill}</span> : null}
                      {item.needsAccount ? `${item.needsAccount} · ` : ""}
                      <a href={item.source}>{checkedOn(item.verifiedAt, text)}</a>
                    </span>
                  </span>
                </label>
              ))}
            </fieldset>
          );
        })}
      </div>
      <div className={styles.findMore}>
        <p>
          <strong>{t.otherTitle}</strong> <Rich text={t.other} links={{ directory: localUrl(DIRECTORY_URL, text.lang) }} />
        </p>
        <ol>
          {t.checks.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
        <p>{t.otherEnd}</p>
      </div>
      {missing.length > 0 ? (
        <p className={styles.notHere}>
          {fill(t.missing, { os: OS_NAME[os], list: missing.map((i) => i.name).join(", ") })}
        </p>
      ) : null}
    </div>
  );
}
