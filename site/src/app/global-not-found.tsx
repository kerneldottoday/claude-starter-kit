import "@/app/globals.css";
import { LostView } from "@/views/LostView";
import { homeMeta, lostMeta } from "@/views/meta";
import { Shell } from "@/views/Shell";

export const metadata = { ...homeMeta("en"), ...lostMeta("en") };

/** Written as out/404.html. A page missing under /fr, /es or /de gets that language's own one: app/[lang]/404. */
export default function GlobalNotFound() {
  return (
    <Shell lang="en">
      <LostView lang="en" />
    </Shell>
  );
}
