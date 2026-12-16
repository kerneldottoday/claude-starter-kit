import { useRef } from "react";
import { ARCHETYPES, chosenArchetypes, MAX_ARCHETYPES } from "@/engine/archetypes";
import { CATALOG, CATEGORIES, DIRECTORY_URL } from "@/engine/catalog";
import { WHY_FEW } from "@/engine/content";
import { OS_NAME } from "@/engine/install";
import { makerColor } from "@/engine/makerColors";
import { shortTokens, weigh } from "@/engine/weight";
import { GithubMark } from "./GithubMark";
import { TokenBuddy } from "./TokenBuddy";
import { useBuddy } from "./useBuddy";
import type { ArchetypeId, CatalogItem, Os } from "@/engine/types";
import styles from "./Configurator.module.css";

interface ToolPickerProps {
  readonly os: Os;
  readonly archetypes: readonly ArchetypeId[];
  readonly picks: readonly string[];
  readonly onArchetype: (id: ArchetypeId) => void;
  readonly onToggle: (id: string) => void;
}

function shortDate(iso: string | null): string {
  if (!iso) return "not verified yet";
  const d = new Date(`${iso}T12:00:00Z`);
  return `verified ${d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })}`;
}

/** Who makes the tool, in two or three words, shown on every card. */
function originLabel(item: CatalogItem): string {
  if (item.origin === "anthropic") return "By Anthropic";
  if (item.origin === "startite") return "By Startite";
  return item.origin === "maker" ? `By ${item.by}` : `Community · ${item.by}`;
}

/** The maker's colour as a small dot; a hollow ring for a community tool. Decoration only: the words say who makes it. */
function MakerDot({ color }: { readonly color: string | null }) {
  return color === null ? (
    <span className={styles.makerRing} aria-hidden="true" />
  ) : (
    <span className={styles.makerDot} style={{ backgroundColor: color }} aria-hidden="true" />
  );
}

export function ToolPicker({ os, archetypes, picks, onArchetype, onToggle }: ToolPickerProps) {
  const missing = CATALOG.filter((i) => !i.os.includes(os));
  const chosen = chosenArchetypes(archetypes, ARCHETYPES);
  const full = chosen.length >= MAX_ARCHETYPES;
  const wanted = chosen.flatMap((a) => a.suggests ?? []);
  const suggested = CATALOG.filter((i) => wanted.includes(i.id) && i.os.includes(os) && !picks.includes(i.id));
  const root = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const buddy = useBuddy(root, row);
  const toggle = (id: string) => {
    buddy.fold();
    onToggle(id);
  };
  return (
    <div ref={root} className={buddy.shown ? styles.withBuddy : undefined}>
      <div ref={row} className={styles.archetypes} role="group" aria-label="Start from one or more profiles">
        <span className="muted">Start from one or more profiles:</span>
        {ARCHETYPES.map((a) => {
          const on = archetypes.includes(a.id);
          return (
            <button
              key={a.id}
              type="button"
              className={on ? styles.chipOn : full ? styles.chipOff : styles.chip}
              aria-pressed={on}
              aria-disabled={full && !on}
              title={a.tagline}
              onClick={() => {
                onArchetype(a.id);
                buddy.greet();
              }}
            >
              {a.name}
            </button>
          );
        })}
      </div>
      <p className={styles.tagline} aria-live="polite">
        {chosen.length === 0 ? `Pick up to ${MAX_ARCHETYPES}: their tools add up. Click one again to turn it off.` : null}
        {chosen.map((a) => (
          <span key={a.id} className={styles.taglineLine}>
            <strong>{a.name}.</strong> {a.tagline}
          </span>
        ))}
        {full ? <span className={styles.taglineLine}>That is {MAX_ARCHETYPES} profiles, the most you can light. Turn one off to choose another.</span> : null}
      </p>
      {chosen.length > 0 && !buddy.open ? (
        <p className={styles.suggest}>
          Your setup adds about {shortTokens(weigh(CATALOG, picks).total)} tokens to each session.{" "}
          <button type="button" className={styles.linkButton} onClick={buddy.call}>
            What does that mean?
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
          Goes well with what you chose: {item.name}, a community tool by {item.by}. It is yours to choose.{" "}
          <button type="button" className={styles.linkButton} onClick={() => toggle(item.id)}>
            Add {item.name}
          </button>
        </p>
      ))}

      <p className={styles.whyFew}>
        <strong>{WHY_FEW.title}</strong> {WHY_FEW.body}
      </p>
      <div className={styles.grid}>
        {CATEGORIES.map((cat) => {
          const items = CATALOG.filter((i) => i.category === cat.id && i.os.includes(os));
          if (items.length === 0) return null;
          return (
            <fieldset key={cat.id} className={styles.category}>
              <legend className={styles.catTitle}>{cat.title}</legend>
              {cat.id === "community" ? (
                <p className={styles.catNote}>
                  Made by independent authors, not by Anthropic. We read each one and date the check. Never ticked for you.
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
                      {item.locked ? <span className={styles.always}>🔒 always included</span> : null}
                    </span>
                    <span className={styles.toolBlurb}>{item.blurb}</span>
                    <span className={styles.toolMeta}>
                      <span className={item.origin === "community" ? styles.originCommunity : styles.origin}>
                        {item.repo ? (
                          <a className={styles.repoMark} href={item.repo} aria-label={`${item.by} on GitHub`}>
                            <GithubMark size={12} />
                          </a>
                        ) : (
                          <MakerDot color={makerColor(item)} />
                        )}
                        {originLabel(item)}
                      </span>
                      {item.kind === "skill" ? <span className={styles.kind}>Skill</span> : null}
                      {item.needsAccount ? `${item.needsAccount} · ` : ""}
                      <a href={item.source}>{shortDate(item.verifiedAt)}</a>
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
          <strong>Looking for another app?</strong> <a href={DIRECTORY_URL}>Claude&apos;s own directory</a> lists more than a thousand
          connectors. Before you add one, check three things on its page:
        </p>
        <ol>
          <li>Who makes it: &ldquo;Made by&rdquo; should name the company behind the app, one you already know.</li>
          <li>What it asks for: a sign-in to an account you already have, with a free plan that covers it.</li>
          <li>What it can do: read its list of tools, and skip it if it can do more than you need.</li>
        </ol>
        <p>Anthropic lists them but says it cannot verify that each one works as intended: only add connectors from makers you trust.</p>
      </div>
      {missing.length > 0 ? (
        <p className={styles.notHere}>
          Not on {OS_NAME[os]} yet: {missing.map((i) => i.name).join(", ")}. There, they need an administrator password, or a tool that
          does, and Claude can&apos;t type it for you.
        </p>
      ) : null}
    </div>
  );
}
