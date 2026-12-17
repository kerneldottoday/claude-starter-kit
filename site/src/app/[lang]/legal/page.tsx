import type { Metadata } from "next";
import { asLanguage } from "@/i18n/langs";
import { LegalView } from "@/views/LegalView";
import { legalMeta } from "@/views/meta";
import type { LangParams } from "../layout";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return legalMeta(asLanguage((await params).lang));
}

export default async function Legal({ params }: LangParams) {
  return <LegalView lang={asLanguage((await params).lang)} />;
}
