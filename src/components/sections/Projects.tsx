'use client';

import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

/**
 * Cards are flat dark surfaces with hairline borders — the previous version used
 * seven different pastel gradients at 20% opacity over white, which read as
 * unrelated sticky notes and encoded no meaning.
 *
 * Each card leads with its headline `metric`, so the strongest fact is the first
 * thing scanned rather than being buried mid-paragraph.
 */
const projects = [
  {
    title: "SapaBay",
    subtitle: "P2P Commerce Platform",
    type: "Personal project · 2026",
    url: "https://sapabay.ng/",
    metric: { value: "Live", label: "sapabay.ng" },
    description:
      "A high-liquidity peer-to-peer marketplace optimized for speed of trade and verified deal discovery.",
    problem:
      "P2P markets suffer from pricing friction, dead listings, and low trust, making it hard to sell quickly.",
    solution:
      "An 'Active Selling' engine with automated Fire Sale logic, using similarity matching to verify deal urgency, plus real-time buyer alerts.",
    technologies: ["Laravel", "MySQL", "Redis", "Full-Text Search", "Paystack"],
    role: "Founder & Engineer",
  },
  {
    title: "BritEdge",
    subtitle: "Fintech App",
    type: "Bomdrive · Live on Play Store",
    metric: { value: "$500K+", label: "Moved through live payment flows" },
    description:
      "Transfers, VTU top-ups, property sales, loans, group savings with built-in lending, and a full payroll system.",
    problem:
      "The platform needed reliable transaction handling and reconciliation across multiple financial providers, and a payroll system that nets out dues, charges, and loan repayments against live balances before disbursement.",
    solution:
      "Own the platform end to end — backend and admin dashboard. That includes the payment engine, the payroll system, transaction-lifecycle handling, balance tracking, webhooks, and automated reconciliation across Safehaven MFB and Reloadly.",
    technologies: ["Laravel", "MySQL", "Redis", "Payroll", "Safehaven MFB", "Reloadly"],
    role: "Full-stack — backend, payroll & admin",
  },
  {
    title: "Viraleety",
    subtitle: "Influencer Marketplace",
    type: "Crudpen · Live",
    metric: { value: "1,800+", label: "Users · $40K+ processed" },
    description:
      "Influencer-brand marketplace with a digital wallet, multi-gateway payments, and automated commission payouts.",
    problem:
      "Connecting brands and influencers required secure wallet balances, several payment rails including crypto, and commission payouts that settle without manual intervention.",
    solution:
      "Built the full Laravel backend with Stripe, Paystack, Flutterwave and Kora, crypto via Cryptomus, and automated commission payouts — plus the React user app and admin dashboard.",
    technologies: ["Laravel", "React", "Filament", "Stripe", "Paystack", "Cryptomus"],
    role: "Full-stack engineer",
  },
  {
    title: "EnRaven Events",
    subtitle: "Rental & Event SaaS",
    type: "Crudpen · Canada-based client",
    metric: { value: "Sole", label: "Engineer on the build" },
    description:
      "Rental and event-management SaaS built end to end as the only engineer on the project.",
    problem:
      "Rental operations needed per-day inventory availability, flexible payment processing, and automated handling of late returns and receipts.",
    solution:
      "Built a per-day inventory reservation engine, swappable Stripe/Square payments, automated late-fee scheduling, PDF receipts, and the Filament operations admin.",
    technologies: ["Laravel 12", "React", "Inertia.js", "Filament", "Square", "Docker"],
    role: "Sole engineer",
  },
  {
    title: "Paramount Students",
    subtitle: "Education SaaS",
    type: "Professional · May 2024 – Jul 2025",
    metric: { value: "2,000+", label: "Notifications processed daily" },
    description:
      "Education platform with real-time chat, a high-throughput notification system, and role-based access control.",
    problem:
      "The platform needed scalable backend support for real-time communication, role-based access, and high-frequency notifications.",
    solution:
      "Built the backend on clean architecture with WebSocket chat, Redis-backed queues, and Sanctum-based authentication and RBAC.",
    technologies: ["Laravel", "MySQL", "Redis", "WebSocket", "Sanctum", "PHPUnit"],
    role: "Backend engineer (primary)",
  },
  {
    title: "BritTransport",
    subtitle: "Ticketing System",
    type: "Bomdrive · Live",
    metric: { value: "500+", label: "Bookings processed daily" },
    description:
      "Digital manifest and ticketing system with QR codes and automated notifications.",
    problem:
      "The operator needed automated booking with complex filtering, ticket generation, and fast lookups at boarding time.",
    solution:
      "Engineered a manifest system with indexed multi-parameter search, QR-code generation, and Laravel queue-based SMS and email notifications.",
    technologies: ["Laravel", "MySQL", "Redis", "QR Codes", "Queue Workers"],
    role: "Engineer",
  },
  {
    title: "Rhapta",
    subtitle: "Giving & Partnership Tracker",
    type: "Global Hackathon · $5,000 award",
    metric: { value: "Top 21", label: "Of 5,000+ submissions" },
    description:
      "Partnership and giving-tracking app that recorded online and offline contributions automatically.",
    problem:
      "Contributions were collated by hand, costing the collections team time and leaving zonal leads without live visibility into project progress.",
    solution:
      "Built a TypeScript/Node.js backend with a React Native mobile app and React admin dashboard, tracking every contribution and surfacing real-time progress per project.",
    technologies: ["TypeScript", "Node.js", "React Native", "React", "MongoDB"],
    role: "Project lead",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="relative bg-section-alt">
      <div className="section-container relative z-10">
        <AnimatedSection>
          <p className="eyebrow mb-4">Projects</p>
        </AnimatedSection>

        <AnimatedSection delay={0.08}>
          <h2 className="section-title mb-4">
            Notable <span className="text-gradient">projects</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.14}>
          <p className="text-muted-foreground text-lg mb-14 max-w-2xl leading-relaxed">
            Production systems delivered across fintech, logistics, travel, SaaS, and
            education.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, index) => (
            <AnimatedSection key={project.title} delay={0.06 * Math.min(index, 4)}>
              <motion.article
                className="group relative h-full card-flat p-6 flex flex-col transition-colors duration-300 hover:border-strong"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-start justify-between gap-3 mb-5">
                  <p className="eyebrow-dim leading-relaxed">{project.type}</p>
                  {project.url && (
                    <motion.a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title}`}
                      className="text-dim hover:text-accent transition-colors flex-shrink-0 -mt-1"
                      whileHover={{ scale: 1.12, rotate: 45 }}
                    >
                      <ArrowUpRight size={17} />
                    </motion.a>
                  )}
                </div>

                <h3 className="text-xl font-semibold text-foreground tracking-tight leading-tight">
                  {project.title}
                </h3>
                <p className="text-dim text-sm mt-0.5 mb-5">{project.subtitle}</p>

                {/* Headline number, set before any prose */}
                <div className="mb-5">
                  <div className="stat-figure">{project.metric.value}</div>
                  <div className="stat-label">{project.metric.label}</div>
                </div>

                <p className="text-muted-foreground text-[15px] leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="space-y-4 mb-6 flex-1">
                  <div>
                    <p className="eyebrow-dim mb-1.5">Problem</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <p className="eyebrow-dim mb-1.5">Solution</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="rule-fade mb-4" />
                  <p className="text-[13px] text-accent/90 mb-3">{project.role}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] text-dim bg-surface-2 px-2 py-1 rounded border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};
