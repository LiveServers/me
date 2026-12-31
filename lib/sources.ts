import { project as showcase } from "../content/data";
import { z } from "zod";
import { XMLParser } from "fast-xml-parser";
import { article, canonical, type Data, type Project } from "./model";
export function parseFeed(xml: string) {
  if (xml.length > 3000000 || /<!DOCTYPE|<!ENTITY/i.test(xml))
    throw Error("Unsupported feed");
  const feed = new XMLParser({
    processEntities: false,
    parseTagValue: false,
    isArray: (n) => n === "item",
  }).parse(xml);
  return z
    .array(
      z.object({
        title: z.string(),
        link: z.string(),
        pubDate: z.string(),
        category: z.unknown().optional(),
      }),
    )
    .parse(feed.rss.channel.item ?? [])
    .map((p) =>
      article.parse({
        title: p.title.replaceAll("&amp;", "&"),
        url: p.link.split("?")[0],
        date: new Date(p.pubDate).toISOString().slice(0, 10),
        platform: "Medium",
        category:
          typeof p.category === "string"
            ? p.category
            : Array.isArray(p.category)
              ? p.category[0]
              : "Medium",
      }),
    );
}
const repository = z.object({
  name: z.string(),
  html_url: z.string().startsWith("https://github.com/"),
  private: z.literal(false),
  fork: z.boolean(),
  archived: z.boolean(),
  description: z.string().nullable(),
  language: z.string().nullable(),
  stargazers_count: z.number(),
  pushed_at: z.iso.datetime().nullable(),
});
export async function repositories(data: Data, request: typeof fetch = fetch) {
  const key = (url: string) => canonical(url).toLowerCase();
  const allowed = new Set(showcase.map((p) => key(p.url)));
  for (const entry of data.settings.exclude)
    allowed.delete(
      key(entry.startsWith("https://") ? entry : "https://github.com/" + entry),
    );
  const projects = new Map<string, Project>();
  for (const p of data.project)
    if (allowed.has(key(p.url))) projects.set(key(p.url), p);
  if (!process.env.OFFLINE)
    await Promise.allSettled(
      [...projects].map(async ([id, p]) => {
        const path = "repos/" + id.slice("github.com/".length);
        const r = await request("https://api.github.com/" + path, {
          next: { revalidate: 43200 },
          signal: AbortSignal.timeout(4500),
          headers: process.env.GITHUB_TOKEN
            ? { Authorization: "Bearer " + process.env.GITHUB_TOKEN }
            : {},
        });
        if (!r.ok) return;
        const raw = await r.json();
        if (raw?.private === true) {
          projects.delete(id);
          return;
        }
        const repo = repository.parse(raw);
        if (key(repo.html_url) !== id) return;
        if (repo.fork || repo.archived) {
          projects.delete(id);
          return;
        }
        projects.set(id, {
          ...p,
          description: p.description ?? repo.description ?? undefined,
          items: p.items.length
            ? p.items
            : repo.language
              ? [repo.language]
              : [],
          stars: repo.stargazers_count,
          updated: repo.pushed_at?.slice(0, 10) ?? p.updated,
        });
      }),
    );
  return [...projects.values()].sort(
    (a, b) => Number(b.featured) - Number(a.featured),
  );
}
