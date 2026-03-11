"use client";

import { portfolio } from "@/data/portfolio";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { motion } from "framer-motion";
import { Github, Linkedin, ChevronDown, MapPin } from "lucide-react";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh items-center justify-center overflow-hidden px-4"
    >
      {/* Background orbs — smaller blur on mobile for GPU perf */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[300px] w-[300px] rounded-full bg-[var(--accent-color)] opacity-20 blur-[80px] sm:h-[500px] sm:w-[500px] sm:blur-[120px]" />
        <div className="absolute -right-40 -bottom-40 h-[300px] w-[300px] rounded-full bg-[var(--accent-warm)] opacity-15 blur-[80px] sm:h-[500px] sm:w-[500px] sm:blur-[120px]" />
      </div>

      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-3xl text-center"
      >
        <motion.p
          variants={fadeUp}
          className="mb-2 text-sm font-medium tracking-widest text-[var(--muted-custom)] uppercase"
        >
          Hi, I&apos;m
        </motion.p>
        <motion.h1
          variants={fadeUp}
          className="font-heading text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
        >
          <span className="bg-gradient-to-r from-[var(--accent-color)] to-[var(--accent-warm)] bg-clip-text text-transparent">
            {portfolio.name}
          </span>
        </motion.h1>

        <motion.div
          variants={fadeUp}
          className="mt-4 flex h-10 items-center justify-center text-lg font-medium text-[var(--foreground-custom)] sm:text-2xl"
        >
          <AnimatedText
            words={[
              "Frontend Engineer",
              "React Specialist",
              "Next.js Developer",
              "UI/UX Enthusiast",
            ]}
          />
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-xl text-base text-[var(--muted-custom)] sm:text-lg"
        >
          {portfolio.tagline}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="#projects"
            className="bg-[var(--accent-color)] text-[#0a0a0f] hover:opacity-90"
          >
            View My Work
          </MagneticButton>
          <MagneticButton
            href="#contact"
            className="border border-[var(--border-custom)] text-[var(--foreground-custom)] hover:bg-[var(--surface)]"
          >
            Get in Touch
          </MagneticButton>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-8 flex items-center justify-center gap-4"
        >
          <a
            href={portfolio.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-custom)] text-[var(--muted-custom)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground-custom)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
            aria-label="GitHub profile"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={portfolio.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-custom)] text-[var(--muted-custom)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground-custom)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
            aria-label="LinkedIn profile"
          >
            <Linkedin className="h-5 w-5" />
          </a>
        </motion.div>
      </motion.div>

      {/* Location badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute right-6 bottom-24 hidden items-center gap-2 rounded-full border border-[var(--border-custom)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--muted-custom)] sm:flex"
      >
        <MapPin className="h-3 w-3 animate-pulse text-[var(--accent-color)]" />
        {portfolio.location}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="h-6 w-6 text-[var(--muted-custom)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
