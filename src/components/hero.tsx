import { ArrowDown, Briefcase, Download, MapPin } from "lucide-react";
import Image from "next/image";
import { profile } from "@/content/profile";
import { isShown, visible } from "@/lib/placeholders";
import { FadeIn } from "./fade-in";
import { ButtonLink, Container } from "./ui";

const STATUS_DOT = {
  open: "bg-[#1f9d55]",
  selective: "bg-fg-3",
  unavailable: "bg-line-strong",
} as const;

export function Hero() {
  const { availability, links, resume } = profile;
  const firstName = profile.name.split(" ")[0];
  const current = visible(profile.timeline)[0];
  const contactLinks = [links.github, links.linkedin, links.email].filter(isShown);

  return (
    <section id="top" aria-labelledby="hero-title" className="pb-20 pt-10 md:pb-28 md:pt-16">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
        <div>
          <FadeIn>
            <p className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5 text-[14px] text-fg-2">
              <span className={`size-2 rounded-full ${STATUS_DOT[availability.status]}`} aria-hidden />
              {availability.label}
            </p>
          </FadeIn>

          <FadeIn delay={0.05}>
            <h1 id="hero-title" className="text-[56px] font-semibold leading-[0.95] tracking-[-0.045em] sm:text-[72px] md:text-[88px]">
              Hi, I&apos;m {firstName}.
            </h1>
            <p className="mt-5 max-w-[22ch] font-display text-[36px] leading-[1.05] tracking-[-0.01em] md:text-[46px]">
              {profile.headline}
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="mt-7 max-w-[54ch] text-[18px] leading-relaxed text-fg">{profile.summary}</p>
            <p className="mt-3 max-w-[60ch] text-[16px] text-fg-2">{profile.intro}</p>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-fg-2">
              <li className="inline-flex items-center gap-2">
                <MapPin size={16} strokeWidth={1.75} aria-hidden /> {profile.location}
              </li>
              {current && (
                <li className="inline-flex items-center gap-2">
                  <Briefcase size={16} strokeWidth={1.75} aria-hidden /> {current.role.split(",")[0]} at {current.organization}
                </li>
              )}
            </ul>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="#projects" variant="primary">
                <ArrowDown size={16} strokeWidth={2} aria-hidden /> Explore projects
              </ButtonLink>
              {resume.available ? (
                <ButtonLink href={resume.href} download>
                  <Download size={16} strokeWidth={2} aria-hidden /> Download CV
                </ButtonLink>
              ) : (
                <ButtonLink href="#contact">Ask for my CV</ButtonLink>
              )}
            </div>

            <div className="mt-10 flex max-w-[480px] flex-wrap items-center gap-3 border-t border-line pt-6">
              <span className="mr-1 text-[15px] text-fg-2">Find me on</span>
              {contactLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className={`inline-flex min-h-10 items-center rounded-full border border-line px-4 text-[14px] font-medium transition-colors duration-150 hover:border-fg-3 hover:bg-bg-2 ${l.placeholder ? "border-dashed" : ""}`}
                  title={l.placeholder ? "Placeholder: edit src/content/profile.ts" : undefined}
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.2} className="mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[420px]">
          <Image
            src="/illustrations/portrait.svg"
            alt=""
            width={804}
            height={1115}
            priority
            unoptimized
            className="h-auto w-full select-none"
          />
        </FadeIn>
      </Container>
    </section>
  );
}
