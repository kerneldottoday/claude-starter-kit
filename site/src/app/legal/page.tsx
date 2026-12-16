import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CONTACT_EMAIL, REPO_URL, SITE_URL } from "@/site";
import styles from "./legal.module.css";

export const metadata: Metadata = {
  title: "Legal & privacy · Startite",
  description: "Who makes Startite, what happens to your data (very little), and the terms of use.",
  alternates: { canonical: `${SITE_URL}/legal` },
};

/** Change this date with the text. */
const UPDATED = "16 December 2026";

export default function Legal() {
  const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
  return (
    <>
      <Header />
      <main className={styles.page} id="setup">
        <p className={styles.code}>&gt; legal</p>
        <h1 className={styles.title}>Legal &amp; privacy</h1>
        <p className={styles.lead}>The short version: no account, no cookies, no tracking. This site is free and open source.</p>
        <p className={styles.date}>Last updated: {UPDATED}</p>

        <section>
          <h2>Who makes this site</h2>
          <p>Startite is a personal, free and open source project by Yankel, in France. It sells nothing and shows no ads. To reach a human, write to {mail}.</p>
          <p>
            The site is hosted by Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA (
            <a href="https://www.cloudflare.com">cloudflare.com</a>).
          </p>
          <p>Startite is not affiliated with Anthropic. Claude and Claude Code are trademarks of Anthropic.</p>
        </section>

        <section>
          <h2>Your data</h2>
          <ul>
            <li>
              <strong>What you pick and type on the site</strong> stays in your browser. Your prompt is written there, and we never receive it. When you
              paste it into Claude, it goes to Anthropic, under Anthropic&apos;s own terms.
            </li>
            <li>
              <strong>Cookies:</strong> none, so there is no banner. Your browser only remembers two settings, if you change them: animations paused, and
              the small crystal closed. They are never sent to us.
            </li>
            <li>
              <strong>Visits:</strong> we use no analytics. Like any host, Cloudflare handles your IP address to deliver the site and protect it.
            </li>
            <li>
              <strong>Emails:</strong> if you write to us, we use your address and your message only to answer you, and keep them no longer than that
              takes. The mailbox is hosted by OVHcloud, a French company.
            </li>
          </ul>
          <p>
            You can ask to see, correct or delete what we hold about you at {mail}. If our answer does not satisfy you, you can complain to the French data
            protection authority, the <a href="https://www.cnil.fr/en">CNIL</a>, or to the one in your country.
          </p>
        </section>

        <section>
          <h2>Terms of use</h2>
          <ul>
            <li>Startite is free, and comes as it is, without warranty. We check each tool we list, but we do not control how it changes later.</li>
            <li>
              Claude Code and the tools belong to their makers, each with its own terms and prices. Read what Claude asks you before you say yes, and keep a
              copy of the files that matter to you.
            </li>
            <li>
              You can reuse the code under the <a href={`${REPO_URL}/blob/main/LICENSE-CODE`}>MIT licence</a>, and the handbook and texts under{" "}
              <a href={`${REPO_URL}/blob/main/LICENSE`}>Creative Commons Attribution 4.0</a>.
            </li>
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
