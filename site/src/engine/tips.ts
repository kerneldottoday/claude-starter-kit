/**
 * What the crystal says, one tip per click: habits that make a Claude plan last longer.
 * Each one was checked on 15/12/2026 against code.claude.com/docs: costs, mcp (tool search), skills, context-window,
 * prompt-caching (the hour after which an old chat is read again in full) and memory (CLAUDE.md under 200 lines).
 */
export const TIPS: readonly string[] = [
  "Not using a tool? Type /mcp and switch it off. It stays installed.",
  "New topic? Type save, then /clear. A fresh chat is a light chat.",
  "Long chats cost more: Claude reads everything again each time.",
  "Type /context to see what fills Claude's head.",
  "Type /usage to see what eats your plan.",
  "Long break ahead? Save, then /clear. Old chats cost more to wake up.",
  'Be precise. "Make the title blue" beats "improve my site".',
  "Big project? Press Shift+Tab until you see plan mode. Claude plans first.",
  "Wrong direction? Press Esc. Don't wait for the end.",
  "Simple task? Type /model and pick Sonnet. It costs less than Opus.",
  "Easy question? Lower the effort with /effort.",
  "Keep CLAUDE.md under 200 lines. Claude loads it every session.",
  "Skills sleep until needed. Only their name and description load.",
  "Too many skills? Type /skills and turn some off.",
  "/compact reads the whole chat once more. /clear costs nothing.",
];

/** The tip after this one, round and round. */
export function nextTip(index: number): number {
  return (index + 1) % TIPS.length;
}
