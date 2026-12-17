import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PetalGame } from "@/components/PetalGame";
import type { Language } from "@/engine/types";

export function LostView({ lang }: { readonly lang: Language }) {
  return (
    <>
      <Header lang={lang} />
      <main id="setup">
        <PetalGame />
      </main>
      <Footer lang={lang} />
    </>
  );
}
