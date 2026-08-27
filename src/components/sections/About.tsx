import { AnimatedSection } from "@/components/motion/AnimatedSection";

/**
 * The stats run as a full-width band with hairline dividers rather than four
 * bordered tiles — it gives the numbers more presence and breaks the
 * eyebrow → heading → paragraph → card-grid rhythm that every other section
 * would otherwise repeat.
 */
const stats = [
  { value: "4+", label: "Years professional" },
  { value: "$500K+", label: "Payments processed" },
  { value: "12+", label: "Production systems" },
  { value: "99.9%", label: "Uptime sustained" },
];

const education = [
  {
    title: "B.Eng, Electrical & Electronics Engineering",
    detail: "Federal University Otuoke",
    meta: "2019 – 2024 · CGPA 4.05 / 5.0",
  },
  {
    title: "Google Africa Developer Scholarship",
    detail: "Java for Android · Kotlin for Android",
    meta: "2020, 2022",
  },
];

export const About = () => {
  return (
    <section id="about" className="relative bg-background">
      <div className="section-container relative z-10">
        <AnimatedSection>
          <p className="eyebrow mb-4">About</p>
        </AnimatedSection>

        <AnimatedSection delay={0.08}>
          <h2 className="section-title mb-8 max-w-4xl">
            Software engineer{" "}
            <span className="text-gradient">shipping production systems</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.14}>
          <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed max-w-3xl font-light">
            Based in Lagos, Nigeria and open to remote work worldwide. Four-plus years
            shipping live products across fintech, logistics, ride-hailing, travel, and
            education.
          </p>
        </AnimatedSection>

        {/* Stat band */}
        <AnimatedSection delay={0.2}>
          <div className="mt-14 mb-16 grid grid-cols-2 lg:grid-cols-4 divide-x divide-border border-y border-border">
            {stats.map((stat) => (
              <div key={stat.label} className="px-5 py-7 first:pl-0 lg:first:pl-0">
                <div className="stat-figure">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-12 gap-x-14 gap-y-12">
          <div className="lg:col-span-7 space-y-5">
            <AnimatedSection delay={0.1}>
              <p className="text-muted-foreground leading-relaxed">
                I&apos;m a software engineer with 4+ years of professional experience
                shipping production systems, after several years teaching myself to code
                starting in 2014. I work primarily in Laravel and PHP, also build in
                Node.js and Express, and take on the frontend — React, Inertia.js, and the
                admin dashboards that ship alongside the systems I build.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.14}>
              <p className="text-muted-foreground leading-relaxed">
                My deepest specialty is payment and fintech infrastructure: transaction
                lifecycles, reconciliation, and reliable third-party integrations.
                I&apos;ve built payment systems that have moved $500K+ through live
                production flows, integrating Stripe, Paystack, Flutterwave, Kora, Square,
                Cryptomus, Safehaven MFB, and Reloadly.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.18}>
              <p className="text-muted-foreground leading-relaxed">
                Day to day, I design REST APIs, optimize MySQL through indexing and query
                tuning, and build background processing, Redis-backed queues, and real-time
                systems over WebSocket and Pusher. I work with clean architecture, the
                repository pattern, RBAC, and PHPUnit tests on core flows.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.22}>
              <p className="text-muted-foreground leading-relaxed">
                I&apos;ve been the primary or sole engineer on several of these builds —
                owning architecture decisions, setting documentation standards, and
                delivering independently for clients in Nigeria, Canada, and the UK.
              </p>
            </AnimatedSection>
          </div>

          <div className="lg:col-span-5">
            <AnimatedSection delay={0.16}>
              <p className="eyebrow-dim mb-6">Education &amp; Achievements</p>
              <ul className="space-y-6">
                {education.map((item) => (
                  <li key={item.title}>
                    <p className="text-foreground font-medium leading-snug">
                      {item.title}
                    </p>
                    <p className="text-muted-foreground text-sm mt-1">{item.detail}</p>
                    <p className="eyebrow-dim mt-2 tabular">{item.meta}</p>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};
