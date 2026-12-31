import { cache } from "react";
import { createHash } from "node:crypto";
import * as local from "../content/data";
import { schema, merge, canonical, type Article } from "./model";
import { parseFeed, repositories } from "./sources";
import { z } from "zod";
const id = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const base = "https://" + id + ".api.sanity.io/v2025-02-19/data/";
const token = process.env.SANITY_WRITE_TOKEN;
async function cms() {
  if (!id) return { data: schema.parse(local), seen: [] as string[] };
  const query =
    '{"seen":*[_type=="feedImport"].url,' +
    Object.keys(schema.shape)
      .map(
        (k) =>
          '"' +
          k +
          '":*[_type=="' +
          k +
          '"] | order(rank asc,_id asc){...,"image":image.asset->url}' +
          (["settings", "contact", "seo"].includes(k) ? "[0]" : ""),
      )
      .join(",") +
    "}";
  const response = await fetch(
    base +
      "query/" +
      dataset +
      "?perspective=published&query=" +
      encodeURIComponent(query),
    { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) },
  );
  if (!response.ok) throw Error("CMS unavailable");
  const raw = (await response.json()).result;
  for (const k of Object.keys(schema.shape)) {
    for (const row of [raw[k]].flat())
      if (row?.image === null) delete row.image;
  }
  return { data: schema.parse(raw), seen: z.array(z.url()).parse(raw.seen) };
}
async function archive(posts: Article[], published: Set<string>) {
  if (!id || !token || !posts.length) return;
  // Keep a separate import record so unpublishing an article also hides it from RSS.
  const mutations = posts.flatMap((p) => {
    const key = canonical(p.url),
      hash = createHash("sha256").update(key).digest("hex");
    const marker = {
      createIfNotExists: {
        _type: "feedImport",
        _id: "seen-" + hash,
        url: p.url,
      },
    };
    return published.has(key)
      ? [marker]
      : [
          marker,
          {
            createIfNotExists: {
              ...p,
              _type: "article",
              _id: "medium-" + hash,
            },
          },
        ];
  });
  const r = await fetch(base + "mutate/" + dataset, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ mutations }),
    signal: AbortSignal.timeout(5000),
  });
  if (!r.ok) throw Error("Archive failed");
}
export const load = cache(async () => {
  const { data, seen } = await cms();
  const rss = data.settings.rss;
  const feed =
    rss && !process.env.OFFLINE
      ? fetch(rss, {
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(4500),
        })
          .then(async (r) => (r.ok ? parseFeed(await r.text()) : []))
          .catch(() => [])
      : [];
  const [project, posts] = await Promise.all([repositories(data), feed]);
  const known = new Set(seen.map(canonical));
  const fresh = posts.filter((p) => !known.has(canonical(p.url)));
  await archive(
    fresh,
    new Set(data.article.map((p) => canonical(p.url))),
  ).catch(() => console.warn("Medium archive unavailable"));
  return {
    ...data,
    settings: { ...data.settings, exclude: [], rss: undefined },
    project,
    article: merge([...data.article, ...fresh]),
  };
});
