import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { isShown, visible } from "@/lib/placeholders";
import { InDevelopmentList, ProjectCard } from "./project-card";
import { Container, PlaceholderNote, Section, Tag } from "./ui";

export function ProjectsSection() {
  const shipped = visible(projects.filter((p) => p.status === "shipped"));
  const building = visible(projects.filter((p) => p.status === "in-development"));
  return (
    <Section
      id="projects"
      title="Selected projects"
      intro="Systems I have designed and built end to end. Each case study covers the problem, the architecture, the decisions and how the result was evaluated."
    >
      <div className="flex flex-col gap-8">
        {shipped.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
      <InDevelopmentList projects={building} />
    </Section>
  );
}

export function AboutSection() {
  const timeline = visible(profile.timeline);
  return (
    <Section id="about" title="About me" tone="raised">
      <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex max-w-[62ch] flex-col gap-6 text-[18px] leading-[1.7] text-fg-2 first:[&>p]:text-fg">
          {profile.about.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
        <div className="flex flex-col gap-12">
          <div>
            <h3 className="mb-4 text-[15px] font-medium text-fg-2">Now</h3>
            <ul className="flex flex-col gap-3 border-l border-line pl-5 text-[16px]">
              {profile.now.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
          {timeline.length > 0 && (
            <div>
              <h3 className="mb-4 text-[15px] font-medium text-fg-2">Experience</h3>
              <ol className="border-t border-line">
                {timeline.map((t, i) => (
                  <li key={i} className={`grid gap-1 border-b border-line py-5 ${t.placeholder ? "border-dashed" : ""}`}>
                    <span className="font-mono text-[13px] text-fg-3">
                      {t.period}
                      {t.location && ` · ${t.location}`}
                    </span>
                    <span className="font-display text-[24px] leading-tight">{t.organization}</span>
                    <span className="text-[16px] font-medium">{t.role}</span>
                    {t.progression && t.progression.length > 0 && (
                      <span className="text-[14px] text-fg-3">Earlier roles here: {t.progression.join(" · ")}</span>
                    )}
                    <span className="mt-1 text-[15px] leading-[1.6] text-fg-2">{t.summary}</span>
                    {t.placeholder && <PlaceholderNote where="src/content/profile.ts" />}
                  </li>
                ))}
              </ol>
            </div>
          )}
          <div>
            <h3 className="mb-4 text-[15px] font-medium text-fg-2">Education</h3>
            <ul className="border-t border-line">
              {profile.education.map((e) => (
                <li key={e.title} className="grid gap-0.5 border-b border-line py-4">
                  <span className="font-mono text-[13px] text-fg-3">{e.period}</span>
                  <span className="text-[16px]">{e.title}</span>
                  <span className="text-[14px] text-fg-2">{e.institution}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[14px] text-fg-2">Languages: {profile.languages}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function SkillsSection() {
  return (
    <Section id="skills" title="Technical expertise" intro="What I work with, grouped by the problem it solves. No percentages: a skill bar says nothing an interview would not.">
      <dl className="border-t border-line">
        {skillGroups.map((g) => (
          <div key={g.title} className="grid gap-4 border-b border-line py-8 md:grid-cols-[1fr_1.6fr] md:gap-12">
            <dt>
              <span className="block font-display text-[28px] leading-tight">{g.title}</span>
              <span className="mt-1 block text-[15px] text-fg-2">{g.note}</span>
            </dt>
            <dd className="flex flex-wrap content-start gap-2">
              {g.items.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function ContactSection() {
  const { links } = profile;
  const rows = [
    { label: "Email", link: links.email, text: links.email.href.replace("mailto:", "") },
    { label: "LinkedIn", link: links.linkedin, text: links.linkedin.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") },
    { label: "GitHub", link: links.github, text: links.github.href.replace(/^https?:\/\//, "") },
  ].filter((r) => isShown(r.link));
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-bg-2 py-24 md:py-32">
      <Container className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <h2 id="contact-title" className="text-[40px] font-semibold leading-[1.02] tracking-[-0.035em] md:text-[60px]">
            Have an interesting problem to solve? <span className="text-accent">Let&apos;s talk.</span>
          </h2>
          <p className="mt-6 max-w-[52ch] text-[17px] text-fg-2">
            I am interested in AI and LLM engineering roles, and in backend problems where correctness, cost and
            operations matter. Email is the fastest way to reach me.
          </p>
        </div>
        <dl className="border-t border-line">
          {rows.map((r) => (
            <div key={r.label} className={`grid grid-cols-[96px_1fr] items-baseline gap-4 border-b border-line py-4 ${r.link.placeholder ? "border-dashed" : ""}`}>
              <dt className="font-mono text-[13px] text-fg-3">{r.label}</dt>
              <dd className="min-w-0">
                <a href={r.link.href} className="link break-words text-[16px]" {...(r.link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                  {r.text}
                </a>
                {r.link.placeholder && <div><PlaceholderNote where="src/content/profile.ts" /></div>}
              </dd>
            </div>
          ))}
          <div className="grid grid-cols-[96px_1fr] items-baseline gap-4 border-b border-line py-4">
            <dt className="font-mono text-[13px] text-fg-3">Location</dt>
            <dd className="text-[16px]">{profile.location}</dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col gap-3 text-[14px] text-fg-3 sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {profile.fullName}. {profile.location}.
        </span>
        <span>Built with Next.js, Tailwind CSS and Motion.</span>
      </Container>
    </footer>
  );
}
