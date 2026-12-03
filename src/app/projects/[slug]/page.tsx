import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { PipelineFigure } from "@/components/pipeline-figure";
import { ButtonLink, Container, Tag } from "@/components/ui";
import { getProject, projects } from "@/content/projects";
import { isShown } from "@/lib/placeholders";

export function generateStaticParams() {
  return projects.filter((p) => p.detail && isShown(p)).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

const SECTIONS = [
  ["overview", "Overview"],
  ["problem", "Problem"],
  ["solution", "Solution"],
  ["architecture", "Architecture"],
  ["stack", "Technology stack"],
  ["challenges", "Engineering challenges"],
  ["decisions", "Technical decisions"],
  ["evaluation", "Evaluation"],
] as const;

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-line py-14 first:border-t-0 first:pt-0">
      <h2 id={`${id}-h`} className="mb-6 font-display text-[34px] leading-tight tracking-[-0.01em]">{title}</h2>
      {children}
    </section>
  );
}

function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="flex max-w-[68ch] flex-col gap-5 text-[17px] leading-[1.7] text-fg-2">
      {paragraphs.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
    </div>
  );
}

/** Params are read inside Suspense, so navigation shows the shell instantly (Cache Components). */
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
      <ProjectArticle params={params} />
    </Suspense>
  );
}

async function ProjectArticle({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.detail || !isShown(project)) notFound();
  const d = project.detail;

  return (
    <article className="pb-24 pt-12 md:pt-16">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-10 font-mono text-[13px] text-fg-3">
          <Link href="/#projects" className="hover:text-fg">Projects</Link> <span aria-hidden>/</span>{" "}
          <span className="text-fg-2" aria-current="page">{project.title}</span>
        </nav>

        <header className="grid gap-10 border-b border-line pb-14 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h1 className="font-display text-[48px] leading-[1] tracking-[-0.02em] md:text-[72px]">{project.title}</h1>
            <p className="mt-6 max-w-[60ch] text-[19px] leading-relaxed text-fg-2">{project.summary}</p>
          </div>
          <div className="flex flex-col gap-6">
            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {project.tech.map((t) => <li key={t}><Tag>{t}</Tag></li>)}
            </ul>
            <div className="flex flex-wrap gap-3">
              {project.demo && <ButtonLink href={project.demo} variant="primary" target="_blank" rel="noreferrer">Open the live demo</ButtonLink>}
              {project.repo && <ButtonLink href={project.repo} target="_blank" rel="noreferrer">Source on GitHub</ButtonLink>}
            </div>
          </div>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-[200px_1fr] lg:gap-16">
          <nav aria-label="On this page" className="hidden lg:block">
            <ol className="sticky top-24 flex flex-col gap-1 border-l border-line text-[14px]">
              {SECTIONS.map(([id, label], i) => (
                <li key={id}>
                  <a href={`#${id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-fg-2 transition-colors duration-150 hover:border-fg-3 hover:text-fg">
                    <span className="mr-2 font-mono text-[13px] text-fg-3">{i + 1}</span>{label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0">
            <Block id="overview" title="Overview"><Prose paragraphs={d.overview} /></Block>
            <Block id="problem" title="Problem"><Prose paragraphs={d.problem} /></Block>
            <Block id="solution" title="Solution">
              <Prose paragraphs={d.solution} />
              {project.slug === "enterprise-ai-knowledge-assistant" && (
                <div className="mt-10 max-w-[560px]"><PipelineFigure /></div>
              )}
            </Block>

            <Block id="architecture" title="Architecture">
              <Prose paragraphs={[d.architecture.intro]} />
              <figure className="mt-10">
                <div className="overflow-x-auto rounded-lg border border-line bg-bg-2 p-4 md:p-8">
                  <div className="min-w-[560px]">
                    <ArchitectureDiagram diagram={d.architecture.diagram} title={`Architecture of ${project.title}`} />
                  </div>
                </div>
                <figcaption className="mt-4 font-display text-[18px] italic text-fg-2">
                  Fig. 2. Components and the numbered flows between them.
                </figcaption>
              </figure>
              <ol className="mt-8 grid gap-x-10 gap-y-4 md:grid-cols-2">
                {d.architecture.flows.map((f, i) => (
                  <li key={f} className="grid grid-cols-[28px_1fr] gap-3 text-[15px] text-fg-2">
                    <span className="grid size-6 place-items-center rounded-full border border-line-strong font-mono text-[13px] text-fg">{i + 1}</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ol>
            </Block>

            <Block id="stack" title="Technology stack">
              <dl className="border-t border-line">
                {d.stack.map((g) => (
                  <div key={g.group} className="grid gap-3 border-b border-line py-5 md:grid-cols-[220px_1fr]">
                    <dt className="text-[15px] font-medium">{g.group}</dt>
                    <dd className="flex flex-wrap gap-2">{g.items.map((i) => <Tag key={i}>{i}</Tag>)}</dd>
                  </div>
                ))}
              </dl>
            </Block>

            <Block id="challenges" title="Engineering challenges">
              <div className="grid gap-x-10 gap-y-10 md:grid-cols-2">
                {d.challenges.map((c) => (
                  <div key={c.title}>
                    <h3 className="mb-2 text-[18px] font-medium">{c.title}</h3>
                    <p className="text-[16px] leading-[1.65] text-fg-2">{c.body}</p>
                  </div>
                ))}
              </div>
            </Block>

            <Block id="decisions" title="Technical decisions">
              <ol className="border-t border-line">
                {d.decisions.map((x, i) => (
                  <li key={x.title} className="grid gap-2 border-b border-line py-5 md:grid-cols-[40px_260px_1fr] md:gap-6">
                    <span className="font-mono text-[13px] text-fg-3">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[16px] font-medium">{x.title}</span>
                    <span className="text-[16px] text-fg-2">{x.body}</span>
                  </li>
                ))}
              </ol>
            </Block>

            <Block id="evaluation" title="Evaluation">
              <ul className="flex max-w-[68ch] list-disc flex-col gap-3 pl-5 text-[17px] leading-[1.65] text-fg-2 marker:text-fg-3">
                {d.evaluation.method.map((m) => <li key={m}>{m}</li>)}
              </ul>
              {d.evaluation.results && (
                <figure className="mt-10 max-w-[640px]">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-[15px]">
                      <thead>
                        <tr>
                          {d.evaluation.results.columns.map((c, i) => (
                            <th key={c} scope="col" className={`border-b border-line-strong py-2 font-mono text-[13px] font-normal text-fg-3 ${i ? "text-right" : "text-left"}`}>{c}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {d.evaluation.results.rows.map((r) => (
                          <tr key={r[0]}>
                            {r.map((cell, i) =>
                              i === 0 ? (
                                <th key={i} scope="row" className="border-b border-line py-3 text-left font-normal">{cell}</th>
                              ) : (
                                <td key={i} className="border-b border-line py-3 text-right font-mono tabular-nums text-fg-2">{cell}</td>
                              ),
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <figcaption className="mt-4 font-display text-[18px] italic text-fg-2">Table 1. {d.evaluation.results.caption}</figcaption>
                </figure>
              )}
              <p className="mt-8 max-w-[68ch] border-l-2 border-line-strong pl-4 text-[16px] leading-[1.65] text-fg-2">{d.evaluation.caveat}</p>
            </Block>

            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-10 text-[15px]">
              <Link href="/#projects" className="link">Back to all projects</Link>
              {project.repo && <a href={project.repo} className="link" target="_blank" rel="noreferrer">Repository and ADRs</a>}
              {project.demo && <a href={project.demo} className="link" target="_blank" rel="noreferrer">Live demo</a>}
            </div>
          </div>
        </div>
      </Container>
    </article>
  );
}
