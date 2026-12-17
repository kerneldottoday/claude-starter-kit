import { LegalView } from "@/views/LegalView";
import { legalMeta } from "@/views/meta";

export const metadata = legalMeta("en");

export default function Legal() {
  return <LegalView lang="en" />;
}
