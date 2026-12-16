/** Site-wide constants. One place to change when the repo is renamed to kerneldottoday/startite. */
export const REPO_URL = "https://github.com/kerneldottoday/startite";
export const HANDBOOK_URL = `${REPO_URL}/tree/main/guide`;
export const SUGGEST_URL = `${REPO_URL}/issues/new?template=idea.yml`;
export const KERNEL_URL = "https://kernel.today";
/** Public address, used for canonical, Open Graph and the sitemap. Switch to https://startite.com once the domain is bought. */
export const SITE_URL = "https://startite.pages.dev";

/** Where a beginner writes when stuck. Already public in the kit's README. */
export const CONTACT_EMAIL = "contact@kernel.today";

/** Official pages we send people to instead of rewriting them. Checked on 09/12/2026. */
export const OFFICIAL = {
  terminalGuide: "https://code.claude.com/docs/en/terminal-guide",
  troubleshoot: "https://code.claude.com/docs/en/troubleshoot-install",
  uninstall: "https://code.claude.com/docs/en/setup#uninstall-claude-code",
  update: "https://code.claude.com/docs/en/setup#update-claude-code",
  dataUsage: "https://code.claude.com/docs/en/data-usage",
  pricing: "https://claude.com/pricing",
  desktopApp: "https://claude.com/download",
  marketplace: "https://claude.com/marketplace",
} as const;
