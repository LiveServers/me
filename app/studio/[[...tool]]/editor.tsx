import { Studio, defineConfig, defineType, defineField } from "sanity";
import { structureTool } from "sanity/structure";
const credential = "name issuer issued expires? url? image?";
const publication = "title platform date category? url image?";
const fields = {
  settings:
    "name location job tagline second contentTagline? contentFocus? bio years credential workIntro topics github exclude? rss? image?",
  contact: "email message",
  seo: "title description",
  social: "name url",
  employment: "name role period previousRole? previousPeriod? tenure? details? image?",
  education: "name degree",
  certification: credential,
  course: credential,
  technology: "name items",
  project:
    "name url description? problem? items? featured? image? demo? updated?",
  article: publication + " excerpt? minutes?",
  video: publication + " featured? embed?",
};
function field(document: string, key: string) {
  const name = key.replace("?", "");
  const validation = <T extends { required(): T }>(rule: T) =>
    key.endsWith("?") ? rule : rule.required();
  const base = { name, validation };
  switch (name) {
    case "topics":
    case "items":
    case "exclude":
      return defineField({
        ...base,
        type: "array",
        of: [{ type: "string" }],
        description:
          name === "exclude"
            ? "GitHub owner/repo or full GitHub URL"
            : undefined,
      });
    case "image":
      return defineField({
        ...base,
        type: "image",
        description:
          document === "settings"
            ? "Portrait, preferably cropped to 4:5"
            : undefined,
      });
    case "date":
    case "updated":
      return defineField({ ...base, type: "date" });
    case "issued":
    case "expires":
      return defineField({
        name,
        type: "string",
        description: "YYYY-MM",
        validation: (r) =>
          (key.endsWith("?") ? r : r.required()).regex(
            /^\d{4}-(0[1-9]|1[012])$/,
          ),
      });
    case "platform":
      return defineField({
        ...base,
        type: "string",
        options:
          document === "article" ? { list: ["Medium", "LinkedIn"] } : undefined,
      });
    case "rank":
      return defineField({
        name,
        type: "number",
        description: "Lower numbers appear first",
      });
    case "minutes":
      return defineField({
        name,
        type: "number",
        validation: (r) => r.positive(),
      });
    case "featured":
      return defineField({ ...base, type: "boolean" });
    case "url":
    case "rss":
    case "embed":
    case "demo":
      return defineField({
        name,
        type: "url",
        validation: (r) =>
          (key.endsWith("?") ? r : r.required())
            .uri({ scheme: ["https"] })
            .custom((v) => {
              if (!v) return true;
              if (name === "rss" && !v.startsWith("https://medium.com/feed/"))
                return "Use a Medium feed URL";
              if (
                document === "project" &&
                name === "url" &&
                !/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/i.test(v)
              )
                return "Use https://github.com/owner/repository";
              return true;
            }),
      });
    case "email":
      return defineField({
        name,
        type: "string",
        validation: (r) => r.required().email(),
      });
    case "github":
      return defineField({
        name,
        type: "string",
        validation: (r) => r.required().regex(/^[\w-]+$/),
      });
    case "bio":
    case "details":
    case "message":
    case "description":
    case "excerpt":
    case "problem":
      return defineField({ ...base, type: "text", rows: 4 });
    default:
      return defineField({ ...base, type: "string" });
  }
}
const types = Object.entries(fields).map(([name, list]) =>
  defineType({
    type: "document",
    name,
    title:
      name === "settings"
        ? "Site settings & personal information"
        : name[0].toUpperCase() + name.slice(1),
    fields: (list + " rank?").split(" ").map((k) => field(name, k)),
  }),
);
const config = defineConfig({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  basePath: "/studio",
  plugins: [structureTool()],
  schema: { types },
});
export default function Editor() {
  return (
    <div style={{ position: "fixed", inset: 0 }}>
      <Studio config={config} />
    </div>
  );
}
