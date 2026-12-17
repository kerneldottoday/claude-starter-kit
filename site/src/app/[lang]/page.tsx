import { asLanguage } from "@/i18n/langs";
import { HomeView } from "@/views/HomeView";
import type { LangParams } from "./layout";

export default async function Home({ params }: LangParams) {
  return <HomeView lang={asLanguage((await params).lang)} />;
}
