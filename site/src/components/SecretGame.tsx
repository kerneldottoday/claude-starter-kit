"use client";

import { useEffect, useRef } from "react";
import { PetalGame } from "./PetalGame";
import { useText } from "./TextProvider";
import styles from "./Eggs.module.css";

/** The petal game of the lost page, over any page. Escape closes it, like any dialog. */
export function SecretGame({ onClose }: { readonly onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const t = useText().secret;
  useEffect(() => {
    const el = dialog.current;
    el?.showModal();
    return () => el?.close();
  }, []);
  return (
    <dialog ref={dialog} className={styles.secret} aria-label={t.label} onClose={onClose}>
      <PetalGame secret={{ ...t, onClose }} />
    </dialog>
  );
}
