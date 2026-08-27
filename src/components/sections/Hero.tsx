'use client';

import { Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import profilePhoto from "@/assets/emmanuel-photo.jpg";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/* Keeps content visible for reduced-motion users and for the prerenderer,
   which renders with prefers-reduced-motion emulated. */
const staticVariants = { hidden: { opacity: 1 }, visible: { opacity: 1 } };

const heroStats = [
  { value: "$500K+", label: "Payments processed" },
  { value: "4+", label: "Years professional" },
  { value: "12+", label: "Production systems" },
];

const socials = [
  { href: "https://github.com/codedbx", icon: Github, label: "GitHub" },
  { href: "https://linkedin.com/in/emmanuelgita", icon: Linkedin, label: "LinkedIn" },
  { href: "mailto:emmanuel.gita@gmail.com", icon: Mail, label: "Email" },
];

export const Hero = () => {
  const prefersReducedMotion = useReducedMotion();
  const container = prefersReducedMotion ? staticVariants : containerVariants;
  const item = prefersReducedMotion ? staticVariants : itemVariants;

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-background pt-28 pb-20">
      {/* Texture and a single accent bloom — no rotating rings or stacked orbs */}
      <div className="absolute inset-0 dot-field opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-52 -right-40 w-[680px] h-[680px] rounded-full bg-accent opacity-[0.09] blur-[150px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent"
        aria-hidden="true"
      />

      <div className="section-container relative z-10 !py-0 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            className="lg:col-span-7 order-2 lg:order-1"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={item} className="flex items-center gap-2.5 mb-7">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-70 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span className="eyebrow">Available for opportunities</span>
            </motion.div>

            <motion.h1
              variants={item}
              className="font-bold text-foreground tracking-tight leading-[0.98] mb-4"
              style={{ fontSize: "clamp(2.75rem, 1.6rem + 4.6vw, 5.25rem)" }}
            >
              Emmanuel <span className="text-gradient">Gita</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="text-2xl md:text-3xl font-light text-foreground/85 tracking-tight mb-7"
            >
              Software Engineer
            </motion.p>

            <motion.p
              variants={item}
              className="text-muted-foreground text-lg leading-relaxed max-w-xl mb-4"
            >
              4+ years shipping production systems end to end. Payment infrastructure
              I&apos;ve built has moved $500K+ through live flows across fintech,
              logistics, travel, and SaaS. Currently building{" "}
              <a
                href="https://sapabay.ng/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground border-b border-accent/40 hover:border-accent transition-colors"
              >
                SapaBay
              </a>
              , a high-liquidity P2P marketplace engine.
            </motion.p>

            <motion.p variants={item} className="eyebrow-dim mb-9">
              Lagos, Nigeria · Open to remote work worldwide
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap items-center gap-3 mb-10">
              <motion.a
                href="#projects"
                className="group inline-flex items-center gap-2 bg-accent text-accent-foreground px-5 py-3 rounded-lg font-medium text-[15px]"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View my work
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </motion.a>
              <motion.a
                href="/emmanuel-gita-resume.pdf"
                download="Emmanuel_Gita_Resume.pdf"
                className="inline-flex items-center gap-2 border border-border hover:border-accent/40 text-foreground hover:text-accent px-5 py-3 rounded-lg font-medium text-[15px] transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Download size={16} />
                Résumé
              </motion.a>

              <div className="flex items-center gap-1 ml-1">
                {socials.map(({ href, icon: Icon, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={label !== "Email" ? "_blank" : undefined}
                    rel={label !== "Email" ? "noopener noreferrer" : undefined}
                    className="text-dim hover:text-accent transition-colors p-2.5 rounded-lg hover:bg-surface-2"
                    aria-label={label}
                    whileHover={{ y: -2 }}
                  >
                    <Icon size={19} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Metrics carried into the first screen rather than held back */}
            <motion.div
              variants={item}
              className="grid grid-cols-3 gap-x-8 gap-y-4 max-w-xl border-t border-border pt-7"
            >
              {heroStats.map((s) => (
                <div key={s.label}>
                  <div
                    className="font-bold text-accent tracking-tight tabular leading-none"
                    style={{ fontSize: "clamp(1.5rem, 1.05rem + 1.15vw, 2.125rem)" }}
                  >
                    {s.value}
                  </div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative">
              <div
                className="absolute -inset-5 rounded-3xl bg-accent/10 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative w-60 h-72 sm:w-72 sm:h-[22rem] rounded-2xl overflow-hidden border border-border-strong">
                <img
                  src={profilePhoto || "/placeholder.svg"}
                  alt="Emmanuel Gita, software engineer"
                  className="w-full h-full object-cover scale-[1.75]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
