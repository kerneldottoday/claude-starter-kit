import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Mascot } from "@/components/Mascot";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found · Promptite",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className={styles.page} id="setup">
        <Mascot size={96} alive className={styles.mascot} />
        <p className={styles.code}>&gt; 404</p>
        <h1 className={styles.title}>This page isn&apos;t here.</h1>
        <p className={styles.text}>Claude would ask you before guessing, so we will too. Want to go back to your setup?</p>
        <a className="btn-primary" href="/">
          Back to the setup
        </a>
      </main>
      <Footer />
    </>
  );
}
