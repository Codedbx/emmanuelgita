'use client';

import { AnimatedSection } from "@/components/motion/AnimatedSection";

/**
 * Rows rather than boxes of identical pills.
 *
 * The previous version gave every skill the same visual weight, so "MySQL" and
 * "jQuery" read as equally central. `primary` marks the tools actually worked in
 * daily — they render in accent, the rest in dim — so the list communicates
 * depth, not just surface area. This mirrors how the resume qualifies them
 * ("PHP (primary)", "Go (exploring)").
 */
interface SkillRow {
  title: string;
  primary: string[];
  rest: string[];
}

const skillRows: SkillRow[] = [
  {
    title: "Backend",
    primary: ["PHP 7.x/8.x", "Laravel 5–12"],
    rest: [
      "Eloquent",
      "Queues",
      "Broadcasting",
      "Sanctum",
      "Filament",
      "Node.js",
      "Express.js",
      "REST API design",
      "OAuth",
    ],
  },
  {
    title: "Payments & Integrations",
    primary: ["Stripe", "Paystack", "Safehaven MFB"],
    rest: [
      "Flutterwave",
      "Kora",
      "Square",
      "Cryptomus",
      "Reloadly",
      "Sabre GDS",
      "Webhooks",
      "Reconciliation",
    ],
  },
  {
    title: "Databases & Caching",
    primary: ["MySQL", "Redis"],
    rest: [
      "MongoDB",
      "SQL",
      "Indexing",
      "Query optimization",
      "Transactions",
    ],
  },
  {
    title: "Frontend",
    primary: ["React", "Inertia.js", "TypeScript"],
    rest: [
      "React Native",
      "JavaScript",
      "Tailwind CSS",
      "Bootstrap",
      "Blade",
      "jQuery",
    ],
  },
  {
    title: "Real-time & Infrastructure",
    primary: ["WebSockets", "Docker"],
    rest: [
      "Pusher",
      "Linux / Apache",
      "Git / GitHub",
      "GitHub Actions",
      "AWS (S3, Amplify, Route 53)",
    ],
  },
  {
    title: "Practices",
    primary: ["Clean architecture", "PHPUnit / TDD"],
    rest: [
      "Repository pattern",
      "RBAC",
      "Code review",
      "Agile",
      "Python",
      "Kotlin",
      "Go",
    ],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="relative bg-background">
      <div className="section-container relative z-10">
        <AnimatedSection>
          <p className="eyebrow mb-4">Skills</p>
        </AnimatedSection>

        <AnimatedSection delay={0.08}>
          <h2 className="section-title mb-4">
            Technologies I <span className="text-gradient">work in</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.14}>
          <p className="text-muted-foreground text-lg mb-4 max-w-2xl leading-relaxed">
            Production-tested tools across the stack, with the deepest specialty in
            payment and fintech infrastructure.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.18}>
          <p className="text-dim text-sm mb-12 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-accent inline-block" />
            Highlighted items are what I work in day to day.
          </p>
        </AnimatedSection>

        <div className="border-t border-border">
          {skillRows.map((row, index) => (
            <AnimatedSection key={row.title} delay={0.05 * Math.min(index, 4)}>
              <div className="grid md:grid-cols-12 gap-x-8 gap-y-3 py-7 border-b border-border">
                <div className="md:col-span-3">
                  <p className="eyebrow-dim md:pt-1">{row.title}</p>
                </div>
                <div className="md:col-span-9 flex flex-wrap gap-x-2.5 gap-y-2.5">
                  {row.primary.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[13px] text-accent bg-accent/10 border border-accent/25 px-2.5 py-1 rounded"
                    >
                      {s}
                    </span>
                  ))}
                  {row.rest.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[13px] text-muted-foreground bg-surface-2 border border-border px-2.5 py-1 rounded"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};
