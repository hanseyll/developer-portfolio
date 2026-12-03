"use client";

import { FolderOpen, House, Layers, Mail, Menu, UserRound, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";

const NAV = [
  { id: "top", label: "Home", icon: House },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "about", label: "About", icon: UserRound },
  { id: "skills", label: "Skills", icon: Layers },
  { id: "contact", label: "Contact", icon: Mail },
];

function ResumeLink({ className = "" }: { className?: string }) {
  const { resume } = profile;
  return resume.available ? (
    <a href={resume.href} download className={`inline-flex min-h-10 items-center rounded-full border border-line-strong px-4 text-[14px] font-medium transition-colors duration-150 hover:border-fg-3 hover:bg-bg-2 ${className}`}>
      Download CV
    </a>
  ) : (
    <Link href="/#contact" title="Resume on request" className={`inline-flex min-h-10 items-center rounded-full border border-line-strong px-4 text-[14px] font-medium transition-colors duration-150 hover:border-fg-3 hover:bg-bg-2 ${className}`}>
      CV on request
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const panel = useRef<HTMLDivElement>(null);

  // Highlight the section in view (home page only; elsewhere nothing matches).
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    // The last section is too short to reach the middle band: mark it at the bottom.
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) setActive(NAV[NAV.length - 1].id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-bg">
      <div className="mx-auto flex h-20 w-full max-w-[1120px] items-center justify-between px-6 md:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label={`${profile.name}, home`}>
          <span className="grid size-9 place-items-center rounded-[10px] border border-line-strong bg-card text-[14px] font-bold leading-none tracking-[-0.04em] text-fg">
            <span>
              {profile.monogram}
              <span className="text-accent">.</span>
            </span>
          </span>
          <span className="hidden whitespace-nowrap text-[15px] font-medium sm:inline md:hidden lg:inline">{profile.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-line bg-bg-2 p-1.5 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.id}
              href={`/#${n.id}`}
              aria-current={active === n.id ? "true" : undefined}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] text-fg-2 transition-colors duration-150 hover:text-fg aria-[current=true]:bg-accent-strong aria-[current=true]:text-white"
            >
              <n.icon size={16} strokeWidth={1.75} aria-hidden />
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block"><ResumeLink className="whitespace-nowrap" /></div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-md text-fg-2 hover:text-fg md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
        </button>
      </div>

      {open && (
        <div ref={panel} id="mobile-nav" className="border-y border-line bg-bg md:hidden">
          <nav aria-label="Main" className="mx-auto flex max-w-[1120px] flex-col px-6 py-4">
            {NAV.map((n) => (
              <Link
                key={n.id}
                href={`/#${n.id}`}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-line font-display text-[26px] text-fg-2 last:border-0 hover:text-fg"
              >
                {n.label}
              </Link>
            ))}
            <ResumeLink className="mt-4 self-start" />
          </nav>
        </div>
      )}
    </header>
  );
}
