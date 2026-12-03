/**
 * Everything personal on the site comes from this file. Edit it, not the components.
 *
 * Rule: nothing here may be invented. Anything not confirmed yet is marked
 * `placeholder: true`; placeholders show in development (dashed and labelled) and are
 * left out of production builds. See src/lib/placeholders.ts.
 */

export type Availability = "open" | "selective" | "unavailable";

export interface Link {
  label: string;
  href: string;
  placeholder?: boolean;
}

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  summary: string;
  placeholder?: boolean;
}

export const profile = {
  name: "Javier Gonzalez",
  monogram: "JG",
  title: "Backend Engineer",
  focus: "AI & LLM Engineering",
  location: "Medellín, Colombia",
  headline: "Building intelligent systems for the real world.",
  summary:
    "Backend Engineer focused on AI Engineering, LLM systems and scalable software architectures.",
  intro:
    "I build backend systems in Java and Spring Boot: microservices, REST and reactive APIs, PostgreSQL, Redis and RabbitMQ, deployed on AWS with Docker and CI/CD. I now apply the same engineering to systems built around language models: retrieval, grounding, evaluation and cost.",

  availability: {
    status: "open" as Availability,
    label: "Open to AI and LLM engineering roles",
  },

  links: {
    github: { label: "GitHub", href: "https://github.com/hanseyll" } as Link,
    linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/your-handle", placeholder: true } as Link,
    email: { label: "Email", href: "mailto:you@example.com", placeholder: true } as Link,
  },

  /** Put the PDF in /public and set available to true. */
  resume: { href: "/resume.pdf", available: false },

  about: [
    "My background is backend engineering: services that have to stay correct under load, APIs other teams depend on, and data models that survive the next feature. I work mostly with Java and Spring Boot, use hexagonal architecture to keep the domain independent of frameworks, and lean on SOLID to keep code changeable.",
    "Over the last months I have been moving that experience into AI engineering. Language models are one more unreliable dependency: they need contracts, retries, observability, cost accounting and tests. My projects treat them that way, with retrieval you can measure, answers you can verify, and access rules the model cannot talk its way around.",
    "I am working toward senior AI and LLM engineering roles, and I keep learning in public through the projects on this site.",
  ],

  /** Career history. Real entries only; the ones below are placeholders to replace. */
  timeline: [
    {
      period: "Year – present",
      role: "Backend Engineer",
      organization: "Company name",
      summary: "What you built, with which stack, and the result. Replace this entry.",
      placeholder: true,
    },
    {
      period: "Year – year",
      role: "Previous role",
      organization: "Company name",
      summary: "Replace or delete this entry.",
      placeholder: true,
    },
  ] as TimelineEntry[],

  /** What is true right now; shown beside the timeline. */
  now: [
    "Building retrieval-augmented generation systems with Python, FastAPI and pgvector",
    "Evaluating retrieval and generation with labelled datasets and Ragas",
    "Studying agents, tool calling and evaluation of multi-step LLM systems",
  ],

  site: {
    url: "https://example.com",
    description:
      "Javier Gonzalez, Backend Engineer moving into AI and LLM engineering. Projects in retrieval-augmented generation, LLM systems and backend architecture.",
  },
} as const;
