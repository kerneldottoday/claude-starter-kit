"use client";

import { useState } from "react";
import { helpMessage, helpUrl } from "@/engine/help";
import type { InstallStep, Os } from "@/engine/types";
import extras from "./Extras.module.css";

interface HelpLinkProps {
  readonly os: Os;
  readonly step: InstallStep;
}

/** Opens claude.ai with a ready question about this step, and copies it too in case the box comes up empty. */
export function HelpLink({ os, step }: HelpLinkProps) {
  const [opened, setOpened] = useState(false);
  const message = helpMessage(os, step);
  const paste = os === "mac" ? "Cmd+V" : "Ctrl+V";

  const onClick = () => {
    navigator.clipboard?.writeText(message).catch(() => undefined);
    setOpened(true);
  };

  return (
    <p className={extras.askClaude}>
      <a href={helpUrl(message)} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        Stuck? Ask Claude
      </a>
      <span aria-live="polite">
        {opened
          ? ` Opened in a new tab, question copied too: if the box is empty, paste it (${paste}), then add what your screen shows.`
          : " (opens claude.ai with your question ready, free account)"}
      </span>
    </p>
  );
}
