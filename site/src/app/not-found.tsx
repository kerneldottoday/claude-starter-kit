import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PetalGame } from "@/components/PetalGame";

export const metadata: Metadata = {
  title: "Page not found · Startite",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="setup">
        <PetalGame />
      </main>
      <Footer />
    </>
  );
}
