// The book lives once in the repo, in guide/. The site serves a copy, made before each build.
import { copyFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const at = (path) => fileURLToPath(new URL(path, import.meta.url));
copyFileSync(at("../../guide/Startite-Handbook.pdf"), at("../public/Startite-Handbook.pdf"));
