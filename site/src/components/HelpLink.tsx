"use client";

import { useState } from "react";
import { helpMessage, helpUrl } from "@/engine/help";
import { fill } from "@/engine/text";
import type { InstallStep, Os } from "@/engine/types";
import { useText } from "./TextProvider";
import extras from "./Extras.module.css";

interface HelpLinkProps {
  readonly os: Os;
  readonly step: InstallStep;
}

/** Opens claude.ai with a ready question about this step, and copies it too in case the box comes up empty. */
export function HelpLink({ os, step }: HelpLinkProps) {
  const [opened, setOpened] = useState(false);
  const { stuck, help } = useText();
  const message = helpMessage(os, step, help);
  const keys = os === "mac" ? "Cmd+V" : "Ctrl+V";

  const onClick = () => {
    navigator.clipboard?.writeText(message).catch(() => undefined);
    setOpened(true);
  };

  return (
    <p className={extras.askClaude}>
      <a href={helpUrl(message)} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {stuck.link}
      </a>
      <span aria-live="polite">
        {` ${opened ? fill(stuck.opened, { keys }) : stuck.hint}`}
      </span>
    </p>
  );
}
