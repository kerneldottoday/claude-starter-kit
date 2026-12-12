import { ARCHETYPES } from "@/engine/archetypes";
import { CATALOG, CATEGORIES } from "@/engine/catalog";
import { OS_NAME } from "@/engine/install";
import type { ArchetypeId, CatalogItem, Os } from "@/engine/types";
import styles from "./Configurator.module.css";

interface ToolPickerProps {
  readonly os: Os;
  readonly archetype: ArchetypeId | null;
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

export function ToolPicker({ os, archetype, picks, onArchetype, onToggle }: ToolPickerProps) {
  const missing = CATALOG.filter((i) => !i.os.includes(os));
  const profile = ARCHETYPES.find((a) => a.id === archetype);
  const suggested = CATALOG.filter((i) => profile?.suggests?.includes(i.id) && i.os.includes(os) && !picks.includes(i.id));
  return (
    <>
      <div className={styles.archetypes} role="group" aria-label="Start from a profile">
        <span className="muted">Start from a profile:</span>
        {ARCHETYPES.map((a) => (
          <button
            key={a.id}
            type="button"
            className={a.id === archetype ? styles.chipOn : styles.chip}
            aria-pressed={a.id === archetype}
            title={a.tagline}
            onClick={() => onArchetype(a.id)}
          >
            {a.name}
          </button>
        ))}
      </div>
      {profile ? <p className={styles.tagline}>{profile.tagline}</p> : null}
      {suggested.map((item) => (
        <p key={item.id} className={styles.suggest}>
          Goes well with this profile: {item.name}, a community tool by {item.by}. It is yours to choose.{" "}
          <button type="button" className={styles.linkButton} onClick={() => onToggle(item.id)}>
            Add {item.name}
          </button>
        </p>
      ))}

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
                    <input type="checkbox" checked={picks.includes(item.id)} onChange={() => onToggle(item.id)} />
                  )}
                  <span>
                    <span className={styles.toolName}>
                      {item.name}
                      {item.locked ? <span className={styles.always}>🔒 always included</span> : null}
                    </span>
                    <span className={styles.toolBlurb}>{item.blurb}</span>
                    <span className={styles.toolMeta}>
                      <span className={item.origin === "community" ? styles.originCommunity : styles.origin}>{originLabel(item)}</span>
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
      {missing.length > 0 ? (
        <p className={styles.notHere}>
          Not on {OS_NAME[os]} yet: {missing.map((i) => i.name).join(", ")}. There, they need an administrator password, or a tool that
          does, and Claude can&apos;t type it for you.
        </p>
      ) : null}
    </>
  );
}
