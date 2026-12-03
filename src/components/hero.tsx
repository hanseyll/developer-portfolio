import { MapPin } from "lucide-react";
import { profile } from "@/content/profile";
import { isShown } from "@/lib/placeholders";
import { FadeIn } from "./fade-in";
import { PipelineFigure } from "./pipeline-figure";
import { ButtonLink, Container } from "./ui";

const STATUS_DOT = {
  open: "bg-accent",
  selective: "bg-fg-2",
  unavailable: "bg-line-strong",
} as const;

export function Hero() {
  const { availability, links, resume } = profile;
  const contactLinks = [links.github, links.linkedin, links.email].filter(isShown);
  return (
    <section id="top" aria-labelledby="hero-title" className="pb-24 pt-16 md:pb-32 md:pt-24">
      <Container className="grid items-center gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div>
          <FadeIn>
            <p className="mb-8 inline-flex items-center gap-2.5 rounded-md border border-line px-3 py-1.5 text-[14px] text-fg-2">
              <span className={`size-2 rounded-full ${STATUS_DOT[availability.status]}`} aria-hidden />
              {availability.label}
            </p>
          </FadeIn>
          <FadeIn delay={0.06}>
            <p className="mb-4 font-mono text-[14px] text-fg-2">
              {profile.name} · {profile.title} | {profile.focus}
            </p>
            <h1 id="hero-title" className="font-display text-[52px] leading-[0.98] tracking-[-0.02em] sm:text-[64px] md:text-[80px]">
              {profile.headline}
            </h1>
          </FadeIn>
          <FadeIn delay={0.12}>
            <p className="mt-8 max-w-[52ch] text-[19px] leading-relaxed text-fg">{profile.summary}</p>
            <p className="mt-4 max-w-[60ch] text-[16px] text-fg-2">{profile.intro}</p>
          </FadeIn>
          <FadeIn delay={0.18}>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="#projects" variant="primary">Explore projects</ButtonLink>
              {resume.available ? (
                <ButtonLink href={resume.href} download>Download resume</ButtonLink>
              ) : (
                <ButtonLink href="#contact">Ask for my resume</ButtonLink>
              )}
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] text-fg-2">
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} strokeWidth={1.75} aria-hidden /> {profile.location}
              </span>
              {contactLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className={`link ${l.placeholder ? "outline outline-1 outline-dashed outline-accent/60 outline-offset-4" : ""}`}
                  title={l.placeholder ? "Placeholder: edit src/content/profile.ts" : undefined}
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </FadeIn>
        </div>
        <FadeIn delay={0.24}>
          <PipelineFigure />
        </FadeIn>
      </Container>
    </section>
  );
}
