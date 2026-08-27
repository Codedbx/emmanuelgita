import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { Github, Linkedin, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const details = [
  { label: "Location", value: "Lagos, Nigeria" },
  { label: "Availability", value: "Remote, worldwide" },
  { label: "Status", value: "Open to opportunities", accent: true },
];

export const Contact = () => {
  return (
    <section id="contact" className="relative bg-section-alt overflow-hidden">
      {/* Single soft accent bloom — the only decoration in this section */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full opacity-[0.07] blur-[130px] bg-accent"
        aria-hidden="true"
      />

      <div className="section-container relative z-10">
        <AnimatedSection>
          <p className="eyebrow mb-4">Contact</p>
        </AnimatedSection>

        <AnimatedSection delay={0.08}>
          <h2 className="section-title mb-6 max-w-3xl">
            Let&apos;s build{" "}
            <span className="text-gradient">something great</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.14}>
          <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed mb-12">
            I&apos;m open to software engineering roles, contract work, and collaboration.
            I bring 4+ years of professional experience building production systems —
            payment infrastructure, REST APIs, real-time features, and the admin
            dashboards that ship alongside them.
          </p>
        </AnimatedSection>

        {/* Email as the primary target, set at display scale */}
        <AnimatedSection delay={0.2}>
          <a
            href="mailto:emmanuel.gita@gmail.com"
            className="group inline-flex items-baseline gap-3 text-accent hover:text-amber-300 transition-colors"
          >
            <span className="font-semibold tracking-tight break-all text-[clamp(1.5rem,1rem+2.2vw,2.5rem)] leading-tight">
              emmanuel.gita@gmail.com
            </span>
            <ArrowUpRight
              size={26}
              className="flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </AnimatedSection>

        <AnimatedSection delay={0.26}>
          <div className="mt-14 grid sm:grid-cols-3 gap-y-8 gap-x-8 border-t border-border pt-8">
            {details.map((d) => (
              <div key={d.label}>
                <p className="eyebrow-dim mb-2">{d.label}</p>
                <p
                  className={`text-[15px] ${
                    d.accent ? "text-accent" : "text-foreground"
                  }`}
                >
                  {d.accent && (
                    <span className="inline-block w-2 h-2 rounded-full bg-accent mr-2 align-middle" />
                  )}
                  {d.value}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.32}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            {[
              { href: "https://github.com/codedbx", icon: Github, label: "GitHub" },
              {
                href: "https://linkedin.com/in/emmanuelgita",
                icon: Linkedin,
                label: "LinkedIn",
              },
            ].map(({ href, icon: Icon, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-muted-foreground hover:text-accent border border-border hover:border-accent/40 transition-colors px-4 py-2.5 rounded-lg"
                whileHover={{ y: -2 }}
              >
                <Icon size={17} />
                <span className="text-sm font-medium">{label}</span>
              </motion.a>
            ))}
            <motion.a
              href="/emmanuel-gita-resume.pdf"
              download="Emmanuel_Gita_Resume.pdf"
              className="inline-flex items-center gap-2.5 text-muted-foreground hover:text-accent border border-border hover:border-accent/40 transition-colors px-4 py-2.5 rounded-lg"
              whileHover={{ y: -2 }}
            >
              <span className="text-sm font-medium">Résumé (PDF)</span>
            </motion.a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
