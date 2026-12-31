import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Plus,
  Search,
  Star,
  Code2,
  Monitor,
  Smartphone,
  Server,
  Database,
  Cloud,
  Cpu,
  ExternalLink,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { status, type Data, type Project } from "../lib/model";
import { Brand } from "./brand";
function date(s: string) {
  return new Date(s).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: s.length === 10 ? "numeric" : undefined,
    timeZone: "UTC",
  });
}
function Heading({ title, text }: { title: string; text: string }) {
  return (
    <>
      <h2>
        {title}
        <em>.</em>
      </h2>
      <p>{text}</p>
    </>
  );
}
function Choices({
  labels,
  value,
  set,
}: {
  labels: string[];
  value: number;
  set: (i: number) => void;
}) {
  return (
    <div className="choices flex flex-wrap">
      {labels.map((t, i) => (
        <button key={t} aria-pressed={i === value} onClick={() => set(i)}>
          {t}
        </button>
      ))}
    </div>
  );
}
function Picture({ src }: { src?: string }) {
  return src ? (
    <Image alt="" src={src} width={720} height={440} className="picture" />
  ) : null;
}
export function Experience({ data }: { data: Data }) {
  const [tab, set] = useState(0);
  return (
    <div className="paper">
      <Heading title="Where I’ve worked" text={data.settings.workIntro} />
      <Choices
        labels={["Experience", "Certifications", "Technology Stack"]}
        value={tab}
        set={set}
      />
      {tab === 0 ? (
        <>
          {data.employment.map((j) => (
            <article key={j.name + j.period} className="row job">
              <div className="flex items-center gap-3 flex-wrap">
                {j.image && (
                  <Image src={j.image} width={36} height={36} alt="" />
                )}
                <strong>{j.name}</strong>
                {j.tenure && <em>{j.tenure}</em>}
              </div>
              <div className="position">
                <span>{j.role}</span>
                <small>{j.period}</small>
              </div>
              {j.previousRole && (
                <div className="position">
                  <span>{j.previousRole}</span>
                  <small>{j.previousPeriod}</small>
                </div>
              )}
              {j.details && (
                <details open>
                  <summary>
                    Focus areas <Plus size={16} />
                  </summary>
                  <p>{j.details}</p>
                </details>
              )}
            </article>
          ))}
          <h3>Education</h3>
          {data.education.map((e) => (
            <div key={e.name}>
              <strong>{e.name}</strong>
              <p>{e.degree}</p>
            </div>
          ))}
          <div className="credentials">
            {data.settings.years} years of experience ·{" "}
            {data.settings.credential}
          </div>
        </>
      ) : tab === 1 ? (
        <>
          {[data.certification, data.course].map((group, i) => (
            <div key={i}>
              <h3>{i ? "Completed courses" : "Professional certifications"}</h3>
              {group.map((c) => (
                <div key={c.name} className="row">
                  <div className="flex gap-3 items-center">
                    {c.image ? (
                      <Image src={c.image} width={48} height={48} alt="" />
                    ) : (
                      !i && <ShieldCheck />
                    )}
                    <strong>{c.name}</strong>
                  </div>
                  <p>
                    {c.issuer} · {date(c.issued)}
                    {c.expires && " · Expires " + date(c.expires)}
                  </p>
                  {!i && <em>{status(c.expires)} </em>}
                  {c.url && (
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                      href={c.url}
                    >
                      Verify credential ↗
                    </a>
                  )}
                </div>
              ))}
            </div>
          ))}
        </>
      ) : (
        data.technology.map((g, i) => {
          const Icon =
            [Code2, Monitor, Smartphone, Server, Database, Cloud, Cpu][i] ||
            Layers;
          return (
            <div className="row" key={g.name}>
              <strong className="flex items-center gap-2">
                <Icon size={18} />
                {g.name}
              </strong>
              <Tags items={g.items} />
            </div>
          );
        })
      )}
    </div>
  );
}
function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags flex flex-wrap gap-2">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
export function Projects({
  data,
  open,
}: {
  data: Data;
  open: (p: Project) => void;
}) {
  return (
    <div className="paper">
      <Heading
        title="Things I’ve built"
        text="From weekend experiments to software solving real-world business problems."
      />
      {data.project.map((p, i) => (
        <button
          className={"row project " + (!i && p.featured ? "feature" : "")}
          key={p.url}
          onClick={() => open(p)}
        >
          <ArrowUpRight className="float-right" />
          {p.featured && (
            <small className="flex gap-2 items-center">
              <Star size={14} /> Featured
            </small>
          )}
          <Picture src={p.image} />
          <strong>{p.name}</strong>
          <p>{p.description}</p>
          {!i && <Tags items={p.items} />}
        </button>
      ))}
      <a
        target="_blank"
        rel="noopener noreferrer"
        className="btn outlineBtn"
        href={"https://github.com/" + data.settings.github}
      >
        View all on GitHub <ArrowUpRight size={16} />
      </a>
    </div>
  );
}
export function ProjectDetails({ project: p }: { project: Project }) {
  return (
    <>
      <Picture src={p.image} />
      <p>{p.description}</p>
      {p.problem && (
        <>
          <h3>Problem</h3>
          <p>{p.problem}</p>
        </>
      )}
      <Tags items={p.items} />
      <p>
        {p.updated && "Updated " + date(p.updated)}{" "}
        {p.stars !== undefined && " · ★ " + p.stars}
      </p>
      <div className="flex gap-3 flex-wrap">
        <a
          target="_blank"
          rel="noopener noreferrer"
          className="btn primary"
          href={p.url}
        >
          GitHub repository <ExternalLink size={16} />
        </a>
        {p.demo && (
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="btn outlineBtn"
            href={p.demo}
          >
            Live demo ↗
          </a>
        )}
      </div>
    </>
  );
}
export function Articles({ data }: { data: Data }) {
  const [tab, set] = useState(0),
    [filter, choose] = useState(0),
    [query, search] = useState(""),
    [count, show] = useState(5);
  const filters = ["All", "LinkedIn", "Medium"];
  const posts = data.article.filter(
    (p) =>
      (!filter || p.platform === filters[filter]) &&
      [p.title, p.category, p.excerpt]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="paper">
      <Heading
        title="What I’ve been talking about"
        text="Thoughts, tutorials and lessons from building software, exploring AI and trying out technology."
      />
      <Choices labels={["Articles", "Social Content"]} value={tab} set={set} />
      {tab ? (
        data.video.length ? (
          <div className="grid grid-cols-2 gap-4">
            {[...data.video]
              .sort(
                (a, b) =>
                  Number(!!b.featured) - Number(!!a.featured) ||
                  b.date.localeCompare(a.date),
              )
              .map((v) => (
                <div key={v.url}>
                  <a target="_blank" rel="noopener noreferrer" href={v.url}>
                    <Picture src={v.image} />
                    <strong>{v.title} ↗</strong>
                    <p>
                      {v.platform} · {date(v.date)} · {v.category}
                    </p>
                  </a>
                  {v.embed && <Video src={v.embed} title={v.title} />}
                </div>
              ))}
          </div>
        ) : (
          <>
            <h3>Follow my content</h3>
            {data.social
              .filter((s) =>
                [
                  "Instagram",
                  "Facebook",
                  "TikTok",
                  "LinkedIn",
                  "YouTube",
                ].includes(s.name),
              )
              .map((s) => (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="row flex items-center gap-4"
                  key={s.name}
                  href={s.url}
                >
                  <Brand name={s.name} />
                  <strong className="grow">{s.name}</strong>
                  <ArrowUpRight />
                </a>
              ))}
          </>
        )
      ) : (
        <>
          <label className="search flex items-center gap-2">
            <Search size={17} />
            <input
              className="grow min-w-0"
              type="search"
              placeholder="Search articles"
              aria-label="Search articles"
              value={query}
              onChange={(e) => {
                search(e.target.value);
                show(5);
              }}
            />
          </label>
          <Choices
            labels={filters}
            value={filter}
            set={(i) => {
              choose(i);
              show(5);
            }}
          />
          {!posts.length && <p>No matching articles.</p>}
          {posts.slice(0, count).map((p) => (
            <a
              target="_blank"
              rel="noopener noreferrer"
              className="row block"
              key={p.url}
              href={p.url}
            >
              <Picture src={p.image} />
              <small className="flex items-center gap-2 flex-wrap">
                <Brand name={p.platform} />
                {p.platform} · {date(p.date)} · {p.category}
                {p.minutes ? " · " + p.minutes + " min" : ""}
              </small>
              <ArrowUpRight className="float-right" />
              <strong>{p.title}</strong>
              {p.excerpt && <p>{p.excerpt}</p>}
            </a>
          ))}
          {count < posts.length && (
            <button className="btn outlineBtn" onClick={() => show(count + 5)}>
              Load more
            </button>
          )}
        </>
      )}
    </div>
  );
}
function Video({ src, title }: { src: string; title: string }) {
  const [play, set] = useState(false);
  return play ? (
    <iframe
      title={title}
      src={src}
      sandbox="allow-scripts allow-presentation"
      allowFullScreen
    />
  ) : (
    <button onClick={() => set(true)}>Load {title}</button>
  );
}
