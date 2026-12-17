// First, so that the style of a component wins over the general one.
import "@/app/globals.css";
import "lenis/dist/lenis.css";
import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Eggs } from "@/components/Eggs";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TextProvider } from "@/components/TextProvider";
import type { Language } from "@/engine/types";
import { TEXTS } from "@/i18n/texts";

/** The whole document around a page, in one language. */
export function Shell({ lang, children }: { readonly lang: Language; readonly children: ReactNode }) {
  return (
    <html lang={lang} className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <SmoothScroll />
        <TextProvider text={TEXTS[lang].app}>
          {children}
          <Eggs />
        </TextProvider>
      </body>
    </html>
  );
}
