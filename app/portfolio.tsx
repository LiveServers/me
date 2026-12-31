"use client";
import { useEffect, useRef, useState } from "react";
import { topicDetails } from "../content/topics";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  Sun,
  Moon,
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  ArrowRight,
  MapPin,
  Mouse,
  CodeXml,
  Plus,
  Camera,
  X,
  Mail,
  Copy,
  Check,
  Menu,
} from "lucide-react";
import type { Data, Project } from "../lib/model";
import { useNavigation, sections, hashes } from "./navigation";
import { Experience, Projects, Articles, ProjectDetails } from "./sections";
import { Brand } from "./brand";
function Social({ data, short = false }: { data: Data; short?: boolean }) {
  return (
    <div className={"social flex items-center " + (short ? "short" : "")}>
      {data.social
        .filter(
          (s) => !short || ["TikTok", "Facebook", "Instagram"].includes(s.name),
        )
        .map((s) => (
          <a
            target="_blank"
            rel="noopener noreferrer"
            key={s.name}
            href={s.url}
            aria-label={s.name}
            title={s.name}
          >
            <Brand name={s.name} />
          </a>
        ))}
    </div>
  );
}
function Meet({ data }: { data: Data }) {
  const p = data.settings,
    reduce = useReducedMotion();
  return (
    <div className="meet">
      <div
        className="art"
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--offset",
            "translate(" +
              ((e.clientX - r.left) / r.width - 0.5) * 18 +
              "px," +
              ((e.clientY - r.top) / r.height - 0.5) * 14 +
              "px)",
          );
        }}
        onPointerLeave={(e) => e.currentTarget.style.removeProperty("--offset")}
      >
        <div className={"portrait " + (p.image ? "photo" : "")}>
          <Image
            src={p.image || "/placeholder.webp"}
            alt={p.image ? p.name : ""}
            fill
            sizes="(max-width:900px) 90vw, 42vw"
            priority
            unoptimized={!p.image}
          />
        </div>
        {p.topics
          .filter((_, i) => i === 0 || i === p.topics.length - 1)
          .map((topic, i) => {
            const Icon = [CodeXml, Camera][i];
            return (
              <details name="topics" key={topic} className={"tag tag" + i}>
                <summary>
                  <Icon size={17} />
                  {topic}
                  <Plus size={14} />
                </summary>
                <div>{topicDetails[i]}</div>
              </details>
            );
          })}
      </div>
      <div className="follow flex items-center justify-between">
        <div>
          <strong>{p.contentTagline}</strong>
          <p>{p.contentFocus}</p>
        </div>
        <Social short data={data} />
      </div>
    </div>
  );
}
function Theme() {
  return (
    <button
      aria-label="Toggle theme"
      className="theme circle"
      onClick={() => {
        const root = document.documentElement;
        const next =
          getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        try {
          localStorage.theme = next;
        } catch {}
      }}
    >
      <Sun size={19} />
      <Moon size={19} />
    </button>
  );
}
function Clock() {
  const [time, set] = useState("");
  useEffect(() => {
    const tick = () =>
      set(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Africa/Nairobi",
        }),
      );
    tick();
    const t = setInterval(tick, 15000);
    return () => clearInterval(t);
  }, []);
  return <span>{time} EAT</span>;
}
export default function Portfolio({ data }: { data: Data }) {
  const p = data.settings,
    { index, go, frame } = useNavigation(),
    reduce = useReducedMotion();
  const [mobile, setMobile] = useState(false),
    [menu, showMenu] = useState(false),
    [project, select] = useState<Project>(),
    [copied, confirm] = useState("");
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const m = matchMedia("(max-width: 900px)"),
      check = () => setMobile(m.matches);
    check();
    m.addEventListener("change", check);
    return () => m.removeEventListener("change", check);
  }, []);
  function open(item?: Project) {
    select(item);
    confirm("");
    modal.current?.showModal();
    modal.current?.scrollTo(0, 0);
  }
  const linkedin = data.social.find((s) => s.name === "LinkedIn");
  const connect = (
    <>
      Let’s connect <ArrowUpRight size={17} />
    </>
  );
  const navigation = sections.map((s, i) => (
    <button
      key={s}
      aria-current={i === index ? "step" : undefined}
      aria-label={s}
      onClick={() => {
        go(i);
        showMenu(false);
      }}
    >
      <span>{s}</span>
    </button>
  ));
  return (
    <main
      className="portfolio"
      id="intro"
      onKeyDown={(e) => {
        if (e.key === "Escape") showMenu(false);
      }}
    >
      <header className="flex items-center justify-between">
        <button className="brand flex items-center" onClick={() => go(0)}>
          <span />
          {p.name}
        </button>
        <div className="flex items-center gap-3">
          <Theme />
          <button className="btn outlineBtn" onClick={() => open()}>
            {connect}
          </button>
          <button
            className="hamburger circle"
            aria-label="Sections"
            aria-expanded={menu}
            onClick={() => showMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        {menu && <nav className="mobileMenu">{navigation}</nav>}
      </header>
      <div className="split">
        <div className="left">
          <div className="intro">
            <div className="hello flex items-center">
              <i />
              Hey, I’m
            </div>
            <h1>
              {p.name}
              <em>.</em>
            </h1>
            <h2>
              {p.tagline}
              <br />
              <em>{p.second}</em>
            </h2>
            <p className="bio">{p.bio}</p>
            <div className="actions flex items-center">
              <button
                className="btn primary"
                onPointerMove={(e) => {
                  if (!reduce && e.pointerType === "mouse") {
                    const r = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.transform =
                      "translate(" +
                      0.06 * (e.clientX - r.left - r.width / 2) +
                      "px, " +
                      0.12 * (e.clientY - r.top - r.height / 2) +
                      "px)";
                  }
                }}
                onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
                onClick={() => go(2)}
              >
                Explore my work <ArrowRight size={18} />
              </button>
              <button className="btn outlineBtn" onClick={() => open()}>
                {connect}
              </button>
            </div>
            <Social data={data} />
          </div>
          <div className="foot flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin size={15} />
              {p.location}
              <Clock />
            </div>
            <button
              className="flex items-center gap-2"
              onClick={() => go(index === 3 ? 0 : index + 1)}
            >
              <Mouse size={16} />
              {index === 3 ? "Back to start" : "Scroll to explore"}
            </button>
          </div>
        </div>
        <div
          className="panel"
          ref={frame}
          tabIndex={-1}
          role="region"
          aria-label="Portfolio sections"
        >
          <div className="bar flex items-center justify-between">
            <div className="counter flex items-center" aria-live="polite">
              <em>0{index + 1}</em>
              <span>/</span>04
              <i />
              {sections[index]}
            </div>
            <div className="flex gap-2">
              <button
                aria-label="Previous section"
                className="circle"
                disabled={!index}
                onClick={() => go(index - 1)}
              >
                <ArrowUp />
              </button>
              <button
                aria-label="Next section"
                className="circle"
                disabled={index === 3}
                onClick={() => go(index + 1)}
              >
                <ArrowDown />
              </button>
            </div>
          </div>
          <nav className="rail" aria-label="Section progress">
            {navigation}
          </nav>
          {[
            <Meet key="meet" data={data} />,
            <Experience key="work" data={data} />,
            <Projects key="projects" data={data} open={open} />,
            <Articles key="articles" data={data} />,
          ].map((child, i) => (
            <motion.section
              key={i}
              id={hashes[i]}
              aria-label={sections[i]}
              className="slide"
              inert={!mobile && i !== index}
              initial={false}
              animate={{
                opacity: mobile || index === i ? 1 : 0,
                y: mobile || index === i ? 0 : i < index ? "-16%" : "16%",
              }}
              transition={{
                duration: mobile || reduce ? 0 : 0.68,
                ease: [0.22, 1, 0.36, 1],
              }}
              data-active={i === index}
            >
              {child}
            </motion.section>
          ))}
        </div>
      </div>
      <dialog
        ref={modal}
        aria-labelledby="dialogTitle"
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div className="dialogBody">
          <div className="dialogHeading">
            <h2 id="dialogTitle">
              {project?.name ?? "Have something in mind?"}
            </h2>
            <button
              aria-label="Close"
              className="circle close"
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
          </div>
          {project ? (
            <ProjectDetails project={project} />
          ) : (
            <>
              <p>{data.contact.message}</p>
              <div className="flex items-center gap-2 flex-wrap">
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn primary"
                  href={"mailto:" + data.contact.email}
                >
                  <Mail size={18} /> Email me
                </a>
                <button
                  className="btn outlineBtn"
                  aria-label="Copy email address"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(data.contact.email);
                      confirm("Copied");
                    } catch {
                      confirm("Select the address below to copy");
                    }
                  }}
                >
                  {copied === "Copied" ? <Check /> : <Copy size={16} />}
                  <span role="status">{copied || "Copy email"}</span>
                </button>
              </div>
              <p>{data.contact.email}</p>
              {linkedin && (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                  href={linkedin.url}
                >
                  Connect on LinkedIn ↗
                </a>
              )}
              <h3>Follow on social media</h3>
              <Social data={data} />
            </>
          )}
        </div>
      </dialog>
    </main>
  );
}
