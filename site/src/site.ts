/** Site-wide constants. One place to change when the repo is renamed to kerneldottoday/startite. */
export const REPO_URL = "https://github.com/kerneldottoday/startite";
/** The book, served by the site itself. scripts/copy-handbook.mjs copies it from guide/ before each build. */
export const HANDBOOK_URL = "/Startite-Handbook.pdf";
/** The same setup by hand, for a browser without JavaScript. */
export const BY_HAND_URL = `${REPO_URL}#order-of-play`;
export const SUGGEST_URL = `${REPO_URL}/issues/new?template=idea.yml`;
/** Public address, used for canonical, Open Graph and the sitemap. */
export const SITE_URL = "https://startite.com";

/** Where a beginner writes when stuck. Already public in the kit's README. */
export const CONTACT_EMAIL = "contact@startite.com";

/** Official pages we send people to instead of rewriting them. Checked on 09/12/2026. */
export const OFFICIAL = {
  terminalGuide: "https://code.claude.com/docs/en/terminal-guide",
  troubleshoot: "https://code.claude.com/docs/en/troubleshoot-install",
  uninstall: "https://code.claude.com/docs/en/setup#uninstall-claude-code",
  update: "https://code.claude.com/docs/en/setup#update-claude-code",
  dataUsage: "https://code.claude.com/docs/en/data-usage",
  pricing: "https://claude.com/pricing",
  desktopApp: "https://claude.com/download",
  desktopCompare: "https://code.claude.com/docs/en/desktop#feature-comparison",
  marketplace: "https://claude.com/marketplace",
} as const;
