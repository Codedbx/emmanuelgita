'use client';

import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Single-column timeline on a left rail.
 *
 * The previous alternating two-column layout left 50% of the row empty at every
 * step, which made this section a third of the page. Full-width entries on one
 * rail read top-to-bottom and cost roughly half the height.
 *
 * `metrics` pulls the strongest numbers out of the prose so they can be set as
 * display figures — they were previously buried mid-paragraph in body copy.
 */
const experiences = [
  {
    company: "Bomdrive Limited",
    role: "Software Engineer (Contract)",
    period: "Apr 2022 — Present",
    context: "Remote · Fintech & Logistics",
    current: true,
    description:
      "Own a live fintech app end to end — backend and admin dashboard — plus ticketing and ride-hailing systems across the company's product line.",
    metrics: [
      { value: "$500K+", label: "Moved through live payment flows" },
      { value: "500+", label: "Daily bookings ticketed" },
      { value: "2", label: "Apps live on Play Store" },
    ],
    highlights: [
      "BritEdge (live on Play Store): own the platform end to end, building and maintaining both the backend and the admin dashboard — covering transfers, VTU top-ups, property sales, loans, and group savings with built-in lending",
      "Built the platform's payroll system end to end — automated deduction of dues, charges, and loan repayments before disbursement, settled against the same balance and transaction-lifecycle layer as the rest of the app",
      "Implemented full transaction-lifecycle handling, balance tracking, webhook processing, and automated reconciliation across Safehaven MFB and Reloadly",
      "Bompay (live on Play Store): own parts of the payments backend, covering transaction management, multi-provider VTU, and automated reconciliation",
      "BritTransport: built a digital ticketing system handling 500+ daily bookings with QR-code generation, automated notifications, and indexed search for fast lookups",
      "Nairaxi: built the backend and admin dashboard, and designed a real-time, geolocation-based driver-to-rider matching engine with wallet, cash, and card payments",
    ],
  },
  {
    company: "Crudpen Technologies",
    role: "Software Engineer (Freelance)",
    period: "Jan 2022 — Present",
    context: "Remote · Clients in Nigeria, Canada & UK",
    current: true,
    description:
      "Deliver production systems end to end for international clients — backend architecture, payment integrations, and the React frontends and admin dashboards that ship alongside them.",
    metrics: [
      { value: "$40K+", label: "Processed on Viraleety" },
      { value: "1,800+", label: "Users served" },
      { value: "5", label: "Payment rails integrated" },
    ],
    highlights: [
      "Viraleety (live): built the full backend for an influencer-brand marketplace, including a digital wallet, multi-gateway payments across Stripe, Paystack, Flutterwave and Kora, crypto via Cryptomus, and automated commission payouts",
      "Built both the React user-facing app and the admin dashboard for Viraleety",
      "EnRaven Events (Canada-based client): sole engineer on a rental and event-management SaaS built with Laravel 12, React, Inertia.js, Filament and Docker",
      "Engineered a per-day inventory reservation engine, swappable Stripe/Square payments, automated late-fee scheduling, PDF receipts, and the Filament operations admin",
      "Airflourish (travel): built the backend with Sabre GDS flight search and booking, Stripe payments, automated confirmations, and the admin dashboard in React/Inertia",
    ],
  },
  {
    company: "Paramount Students",
    role: "Backend Engineer",
    period: "May 2024 — Jul 2025",
    context: "Remote · United Kingdom · Education SaaS",
    current: false,
    description:
      "Primary backend engineer on an education platform, leading implementation and architecture with clean, documented patterns.",
    metrics: [
      { value: "1,000+", label: "Students on the platform" },
      { value: "2,000+", label: "Notifications processed daily" },
    ],
    highlights: [
      "Led backend implementation and architecture as primary engineer, applying clean architecture across controllers, services, repositories, and DTOs",
      "Designed and built real-time chat over WebSocket with one-to-one and group conversations, threading, read receipts, and media sharing, plus RBAC with Laravel Sanctum",
      "Engineered a Redis-backed Laravel queue notification system, plus automated email alerts for critical events",
      "Built advanced multi-filter search with dynamic query building, implemented caching strategies, set architecture patterns and documentation standards, and wrote PHPUnit tests on core flows",
    ],
  },
  {
    company: "Christ Embassy",
    role: "Software Developer",
    period: "Nov 2018 — Dec 2023",
    context: "Yenagoa, Bayelsa · Audio Streaming & Web",
    current: false,
    description:
      "Built and ran a live audio-streaming platform, sustaining roughly 99.9% uptime across a five-year run.",
    metrics: [
      { value: "10,000+", label: "Monthly listeners" },
      { value: "99.9%", label: "Uptime over five years" },
      { value: "Top 21", label: "Of 5,000+ at a global hackathon" },
    ],
    highlights: [
      "Built and operated a live audio-streaming (radio) platform with real-time commenting over Pusher",
      "Built the platform's admin dashboard, including live-stream link management, comment moderation, and role-based user management for admins, moderators, and members",
      "Led the build of Rhapta, a partnership and giving-tracking app (TypeScript/Node.js backend, React Native mobile, React.js admin) — placed in the top 21 of over 5,000 submissions at a Global Hackathon and won a $5,000 award",
      "Built an internal staff reporting tool for monthly video, audio, or text submissions, giving managers one place to review, give feedback, and audit past reports by role",
      "Managed Linux/Apache deployment and configuration",
    ],
  },
];

export const Experience = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="relative bg-background">
      <div className="section-container relative z-10">
        <AnimatedSection>
          <p className="eyebrow mb-4">Experience</p>
        </AnimatedSection>

        <AnimatedSection delay={0.08}>
          <h2 className="section-title mb-4">
            Where I&apos;ve <span className="text-gradient">shipped</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.14}>
          <p className="text-muted-foreground text-lg mb-16 max-w-2xl leading-relaxed">
            4+ years building production systems across fintech, logistics, travel,
            education, and SaaS.
          </p>
        </AnimatedSection>

        <div className="relative">
          {/* Rail */}
          <div
            className="absolute left-0 top-2 bottom-0 w-px bg-gradient-to-b from-border-strong via-border to-transparent md:left-1"
            aria-hidden="true"
          />

          <div className="space-y-16 md:space-y-20">
            {experiences.map((exp, index) => (
              <AnimatedSection key={exp.company} delay={0.1} direction="up">
                <div className="relative pl-6 md:pl-12">
                  {/* Node */}
                  <span
                    className={`absolute left-0 top-2 -translate-x-1/2 md:left-1 w-[9px] h-[9px] rounded-full ring-4 ring-background ${
                      exp.current ? "bg-accent" : "bg-border-strong"
                    }`}
                    aria-hidden="true"
                  />

                  <header className="mb-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 mb-2">
                      <p className="eyebrow">{exp.company}</p>
                      <p className="eyebrow-dim tabular">{exp.period}</p>
                    </div>
                    <h3 className="text-2xl md:text-[28px] font-semibold text-foreground tracking-tight leading-tight">
                      {exp.role}
                    </h3>
                    <p className="text-dim text-sm mt-1.5">{exp.context}</p>
                  </header>

                  <p className="text-muted-foreground leading-relaxed max-w-3xl mb-7">
                    {exp.description}
                  </p>

                  {/* Metrics — the numbers this role is actually judged on */}
                  <div className="flex flex-wrap gap-x-12 gap-y-6 mb-8">
                    {exp.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="stat-figure">{m.value}</div>
                        <div className="stat-label max-w-[160px]">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="rule-fade mb-6" />

                  <ul className="space-y-3.5 max-w-3xl">
                    {exp.highlights.map((highlight, i) => (
                      <motion.li
                        key={i}
                        className="flex items-start gap-3.5 text-[15px] leading-relaxed text-muted-foreground"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ delay: Math.min(i * 0.05, 0.25), duration: 0.4 }}
                      >
                        <span
                          className="mt-[9px] w-1 h-1 rounded-full bg-accent/70 flex-shrink-0"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
