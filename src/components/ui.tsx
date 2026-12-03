import type { ComponentProps, ReactNode } from "react";

/** Shared building blocks: one button recipe, one tag, one section frame. */

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-[15px] font-medium transition-colors duration-150 ease-out-soft";
const variants = {
  primary: "bg-fg text-bg hover:bg-[#e4e4e7] active:scale-[.985]",
  secondary: "border border-line-strong text-fg hover:border-fg-3 hover:bg-card active:scale-[.985]",
  quiet: "px-0 text-fg-2 hover:text-fg",
} as const;

export function ButtonLink({
  variant = "secondary",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: keyof typeof variants }) {
  return <a className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-sm border border-line px-2 py-0.5 font-mono text-[13px] leading-5 text-fg-2">
      {children}
    </span>
  );
}

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-[1120px] px-6 md:px-8 ${className}`} {...props} />;
}

export function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-24 md:py-32">
      <Container>
        <div className="mb-12 grid gap-4 md:mb-16 md:grid-cols-[1fr_1.2fr] md:items-end">
          <h2 id={`${id}-title`} className="font-display text-[40px] leading-[1.05] tracking-[-0.01em] md:text-[52px]">
            {title}
          </h2>
          {intro && <p className="max-w-[56ch] text-[17px] text-fg-2">{intro}</p>}
        </div>
        {children}
      </Container>
    </section>
  );
}

/** Marks unconfirmed content while developing; never rendered in production. */
export function PlaceholderNote({ where = "src/content" }: { where?: string }) {
  return (
    <span className="font-mono text-[13px] text-accent-text">Placeholder: edit {where}</span>
  );
}
