import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/content/projects";
import { ArchitectureDiagram } from "./architecture-diagram";
import { PlaceholderNote, Tag } from "./ui";

/** The one project card recipe: architecture preview, summary, stack, links. */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const href = `/projects/${project.slug}`;
  return (
    <article className="group relative grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-lg border border-line bg-bg-2 transition-[border-color,transform] duration-150 ease-out-soft md:grid-cols-[1.1fr_1fr] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:border-line-strong">
      <div className="border-b border-line bg-bg p-6 md:border-b-0 md:border-r md:p-10">
        {project.screenshot ? (
          <BrowserFrame url={project.demo}>
            <Image
              src={project.screenshot.src}
              alt={project.screenshot.alt}
              width={project.screenshot.width}
              height={project.screenshot.height}
              sizes="(min-width: 768px) 560px, 100vw"
              className="h-auto w-full"
            />
          </BrowserFrame>
        ) : project.detail ? (
          <ArchitectureDiagram diagram={project.detail.architecture.diagram} title={`Architecture of ${project.title}`} compact />
        ) : (
          <div className="grid aspect-[16/9] place-items-center font-mono text-[13px] text-fg-3">diagram pending</div>
        )}
        <p className="mt-4 font-display text-[17px] italic text-fg-2">
          Fig. {index + 1}. {project.screenshot ? project.screenshot.caption : "System overview."}
        </p>
      </div>
      <div className="flex flex-col gap-5 p-6 md:p-10">
        <div className="font-mono text-[13px] text-fg-3">
          {String(index + 1).padStart(2, "0")} · {project.status === "shipped" ? "Live" : "In development"}
        </div>
        <h3 className="font-display text-[34px] leading-[1.05] tracking-[-0.01em]">
          <Link href={href} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <p className="text-[16px] text-fg-2">{project.summary}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t}><Tag>{t}</Tag></li>
          ))}
        </ul>
        {/* Links sit above the full-card link so each stays clickable. */}
        <div className="relative z-10 mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-2 text-[15px]">
          <Link href={href} className="link">Read the case study</Link>
          {project.repo && <a href={project.repo} className="link" target="_blank" rel="noreferrer">Source on GitHub</a>}
          {project.demo && <a href={project.demo} className="link" target="_blank" rel="noreferrer">Live demo</a>}
        </div>
      </div>
    </article>
  );
}

export function InDevelopmentList({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;
  return (
    <div className="mt-16">
      <h3 className="mb-4 text-[15px] font-medium text-fg-2">In development</h3>
      <ul className="border-t border-line">
        {projects.map((p) => (
          <li key={p.slug} className={`grid gap-2 border-b border-line py-5 md:grid-cols-[1fr_1.4fr_auto] md:items-baseline md:gap-8 ${p.placeholder ? "border-dashed" : ""}`}>
            <span className="font-display text-[24px] leading-tight">{p.title}</span>
            <span className="text-[15px] text-fg-2">
              {p.summary} {p.placeholder && <PlaceholderNote where="src/content/projects.ts" />}
            </span>
            <span className="flex flex-wrap gap-2">{p.tech.map((t) => <Tag key={t}>{t}</Tag>)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A plain browser window around a screenshot: three dots and the address. */
function BrowserFrame({ url, children }: { url?: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-md border border-line-strong bg-card">
      <div className="flex items-center gap-3 border-b border-line px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </span>
        {url && <span className="truncate font-mono text-[13px] text-fg-3">{url.replace(/^https?:\/\//, "")}</span>}
      </div>
      {children}
    </div>
  );
}
