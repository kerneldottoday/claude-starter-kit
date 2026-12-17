import { Header } from "@/components/Header";
import { Hero, Verified } from "@/components/Hero";
import { Configurator } from "@/components/Configurator";
import { Understand } from "@/components/Understand";
import { Promises } from "@/components/Promises";
import { Ready, Why } from "@/components/Why";
import { Footer } from "@/components/Footer";
import type { Language } from "@/engine/types";
import { TEXTS } from "@/i18n/texts";

export function HomeView({ lang }: { readonly lang: Language }) {
  const { page, app } = TEXTS[lang];
  return (
    <>
      <Header lang={lang} />
      <main>
        <Hero t={page.hero} steps={page.steps} start={app.start} />
        <Configurator />
        <Verified lang={lang} />
        <Understand t={page.understand} />
        <Promises t={page.promises} />
        <Why t={page.why} />
        <Ready t={page.ready} start={app.start} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
