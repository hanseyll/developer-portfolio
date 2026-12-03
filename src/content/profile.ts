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
  location?: string;
  summary: string;
  /** Earlier titles held in the same organization, most recent first. */
  progression?: string[];
  placeholder?: boolean;
}

export interface EducationEntry {
  period: string;
  title: string;
  institution: string;
}

export const profile = {
  name: "Javier Gonzalez",
  fullName: "Javier Jose Gonzalez Pacheco",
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
    linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/javigonzalezdev/" } as Link,
    email: { label: "Email", href: "mailto:javierjosegonzal3z@gmail.com" } as Link,
  },

  /** Put the PDF in /public and set available to true. */
  resume: { href: "/resume.pdf", available: true },

  about: [
    "I am a Java developer at Globant in Medellín, where I build backend services and REST APIs with Java and Spring Boot in a microservices architecture, working with relational and NoSQL databases, asynchronous messaging and AWS. I joined as a junior developer in December 2023 and now work at semi-senior level.",
    "Before that I was a backend developer at SUTI, working with Java, Spring Boot, .NET and C#, reactive programming, RabbitMQ, Hibernate and JUnit. Across both roles the constant has been the same: services that stay correct under load, code that stays changeable, and architecture that keeps the domain independent of frameworks.",
    "I am now moving that experience into AI engineering. Language models are one more unreliable dependency: they need contracts, retries, observability, cost accounting and tests. My projects treat them that way, with retrieval you can measure, answers you can verify, and access rules the model cannot talk its way around. I am working toward senior AI and LLM engineering roles.",
  ],

  /** Career history, from the resume. */
  timeline: [
    {
      period: "Dec 2023 – present",
      role: "Java Developer, semi-senior",
      organization: "Globant",
      location: "Medellín",
      summary:
        "Backend services and REST APIs in Java and Spring Boot within a microservices architecture, using relational and NoSQL databases, asynchronous messaging and AWS. Applying LLM concepts at work: RAG, embeddings, vector databases, prompt engineering, structured outputs and tool calling.",
      progression: ["Java Developer, junior advanced", "Java Developer, junior"],
    },
    {
      period: "Feb 2023 – Dec 2023",
      role: "Backend Developer",
      organization: "SUTI",
      location: "Medellín",
      summary:
        "Backend applications in Java, Spring Boot, .NET and C#; microservices and reactive programming; RabbitMQ, Hibernate, JPA and JUnit; refactoring and maintenance of existing applications.",
    },
  ] as TimelineEntry[],

  education: [
    { period: "2021 – 2023", title: "English, B2", institution: "Parlingo" },
    { period: "2022", title: "Java developer", institution: "Java Programming Bootcamp" },
    { period: "2019 – 2020", title: "Technical course in software development", institution: "Politécnico Colombiano Jaime Isaza Cadavid" },
  ] as EducationEntry[],

  languages: "Spanish (native), English (B2)",

  /** What is true right now; shown beside the timeline. */
  now: [
    "Building retrieval-augmented generation systems with Python, FastAPI and pgvector",
    "Evaluating retrieval and generation with labelled datasets and Ragas",
    "Studying agents, tool calling and evaluation of multi-step LLM systems",
  ],

  site: {
    url: "https://javier-gonzalez-snowy.vercel.app",
    description:
      "Javier Gonzalez, Backend Engineer moving into AI and LLM engineering. Projects in retrieval-augmented generation, LLM systems and backend architecture.",
  },
} as const;
