import "@/app/globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { asLanguage, OTHER_LANGUAGES } from "@/i18n/langs";
import { homeMeta } from "@/views/meta";
import { Shell } from "@/views/Shell";

export interface LangParams {
  readonly params: Promise<{ readonly lang: string }>;
}

/** /fr, /es and /de, and nothing else. */
export const dynamicParams = false;

export function generateStaticParams(): { lang: string }[] {
  return OTHER_LANGUAGES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return homeMeta(asLanguage((await params).lang));
}

export default async function LangLayout({ children, params }: LangParams & { readonly children: ReactNode }) {
  return <Shell lang={asLanguage((await params).lang)}>{children}</Shell>;
}
