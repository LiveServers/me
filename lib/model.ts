import { settings, employment } from "../content/data";
import { z } from "zod";
const s = z.string().trim().min(1),
  url = z.url({ protocol: /^https$/ }),
  image = url.refine((v) => new URL(v).hostname === "cdn.sanity.io").optional(),
  items = z.array(s).default([]),
  date = z.iso.date();
const credential = z.object({
  name: s,
  issuer: s,
  issued: s.regex(/^\d{4}-(0[1-9]|1[012])$/),
  expires: s.regex(/^\d{4}-(0[1-9]|1[012])$/).optional(),
  image,
  url: url.optional(),
});
const publication = z.object({
  title: s,
  platform: s,
  date,
  category: s.default("Technology"),
  url,
  image,
});
export const article = publication.extend({
  platform: z.enum(["Medium", "LinkedIn"]),
  excerpt: s.optional(),
  minutes: z.number().positive().optional(),
});
export const project = z.object({
  name: s,
  url: url.refine((v) =>
    /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/i.test(v),
  ),
  description: s.optional(),
  problem: s.optional(),
  items,
  featured: z.boolean().default(false),
  image,
  demo: url.optional(),
  updated: date.optional(),
  stars: z.number().optional(),
});
export const schema = z.object({
  settings: z.object({
    name: s,
    location: s,
    job: s,
    tagline: s,
    second: s,
    contentTagline: s.default(settings.contentTagline),
    contentFocus: s.default(settings.contentFocus),
    bio: s,
    years: s,
    credential: s,
    workIntro: s,
    topics: items,
    github: s.regex(/^[\w-]+$/),
    exclude: items,
    rss: url.refine((v) => v.startsWith("https://medium.com/feed/")).optional(),
    image,
  }),
  seo: z.object({ title: s, description: s }),
  contact: z.object({ email: z.email(), message: s }),
  social: z.array(z.object({ name: s, url })),
  employment: z.array(
    z
      .object({
        name: s,
        role: s,
        period: s,
        previousRole: s.optional(),
        previousPeriod: s.optional(),
        tenure: s.optional(),
        details: z.string().optional(),
        image,
      })
      .transform((job) => {
        // Read the original seeded promotion without requiring a destructive reseed.
        if (!job.details?.startsWith("Previously ") || job.previousRole)
          return job;
        const original = employment.find(
          (j) => j.name === job.name && j.role === job.role && j.previousRole,
        );
        if (!original) return job;
        const prefix =
          "Previously " +
          original.previousRole +
          " (" +
          original.previousPeriod +
          "). ";
        if (!job.details.startsWith(prefix)) return job;
        return {
          ...job,
          previousRole: original.previousRole,
          previousPeriod: original.previousPeriod,
          tenure: job.tenure ?? original.tenure,
          details: job.details.slice(prefix.length),
        };
      }),
  ),
  education: z.array(z.object({ name: s, degree: s })),
  certification: z.array(credential),
  course: z.array(credential),
  technology: z.array(z.object({ name: s, items })),
  project: z.array(project),
  article: z.array(article),
  video: z.array(
    publication.extend({
      featured: z.boolean().optional(),
      embed: url.optional(),
    }),
  ),
});
export type Data = z.infer<typeof schema>;
export type Project = z.infer<typeof project>;
export type Article = z.infer<typeof article>;
export function canonical(link: string) {
  const u = new URL(link);
  return u.hostname.replace(/^www\./, "") + u.pathname.replace(/\/+$/, "");
}
export function merge(posts: Article[]) {
  return [
    ...new Map([...posts].reverse().map((p) => [canonical(p.url), p])).values(),
  ].sort((a, b) => b.date.localeCompare(a.date));
}
export function status(month?: string, now = new Date()) {
  return month && month < now.toISOString().slice(0, 7) ? "Expired" : "Active";
}
