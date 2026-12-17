import type { Metadata } from "next";
import { asLanguage } from "@/i18n/langs";
import { LostView } from "@/views/LostView";
import { lostMeta } from "@/views/meta";
import type { LangParams } from "../layout";

/**
 * Written as out/fr/404.html: for a missing page, Cloudflare Pages serves the nearest 404.html up the folders,
 * so someone lost under /fr gets the French one.
 */
export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return lostMeta(asLanguage((await params).lang));
}

export default async function Lost({ params }: LangParams) {
  return <LostView lang={asLanguage((await params).lang)} />;
}
