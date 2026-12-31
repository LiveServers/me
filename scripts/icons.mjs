import * as icons from "simple-icons";
import { writeFileSync } from "node:fs";
const names = [
  "Github",
  "Medium",
  "Tiktok",
  "Instagram",
  "Facebook",
  "Linktree",
  "Youtube",
  "Linkedin",
];
writeFileSync(
  "app/icons.json",
  JSON.stringify(
    Object.fromEntries(
      names
        .map((n) => [n.toLowerCase(), icons["si" + n]?.path])
        .filter(([, p]) => p),
    ),
  ),
);
