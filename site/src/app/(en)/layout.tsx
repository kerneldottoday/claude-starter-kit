import "@/app/globals.css";
import type { ReactNode } from "react";
import { homeMeta } from "@/views/meta";
import { Shell } from "@/views/Shell";

export const metadata = homeMeta("en");

/** English lives at the root of the site. The other languages: app/[lang]. */
export default function EnglishLayout({ children }: { readonly children: ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
