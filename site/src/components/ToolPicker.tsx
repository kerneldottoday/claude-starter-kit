import { ARCHETYPES } from "@/engine/archetypes";
import { CATALOG, CATEGORIES } from "@/engine/catalog";
import { OS_NAME } from "@/engine/install";
import type { ArchetypeId, Os } from "@/engine/types";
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

export function ToolPicker({ os, archetype, picks, onArchetype, onToggle }: ToolPickerProps) {
  const missing = CATALOG.filter((i) => !i.os.includes(os));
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
      {archetype ? <p className={styles.tagline}>{ARCHETYPES.find((a) => a.id === archetype)?.tagline}</p> : null}

      <div className={styles.grid}>
        {CATEGORIES.map((cat) => {
          const items = CATALOG.filter((i) => i.category === cat.id && i.os.includes(os));
          if (items.length === 0) return null;
          return (
            <fieldset key={cat.id} className={styles.category}>
              <legend className={styles.catTitle}>{cat.title}</legend>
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
          Not on {OS_NAME[os]} yet: {missing.map((i) => i.name).join(", ")}. Its official install there needs an administrator password, which
          Claude can&apos;t type for you.
        </p>
      ) : null}
    </>
  );
}
