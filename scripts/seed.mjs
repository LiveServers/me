import * as data from "../content/data.ts";
import { loadEnvFile } from "node:process";
import { existsSync } from "node:fs";
if (existsSync(".env.local")) loadEnvFile(".env.local");
const {
  NEXT_PUBLIC_SANITY_PROJECT_ID: id,
  NEXT_PUBLIC_SANITY_DATASET: dataset = "production",
  SANITY_WRITE_TOKEN: token,
} = process.env;
if (!id || !token) throw Error("Configure Sanity project and write token");
const mutations = Object.entries(data).flatMap(([type, value]) =>
  [value]
    .flat()
    .map((row, rank) => ({
      createIfNotExists: { _type: type, _id: type + "-" + rank, rank, ...row },
    })),
);
const r = await fetch(
  "https://" + id + ".api.sanity.io/v2025-02-19/data/mutate/" + dataset,
  {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ mutations }),
  },
);
if (!r.ok) throw Error("Seed failed: " + r.status);
console.log("Seeded", mutations.length, "documents");
