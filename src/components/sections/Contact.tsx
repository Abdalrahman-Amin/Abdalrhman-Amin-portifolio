"use client";

import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlowCard } from "@/components/ui/GlowCard";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <SectionHeading title="Let's Build Something Together" />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center gap-6 text-center"
        >
          <motion.p variants={fadeUp} className="text-[var(--muted-custom)]">
            Feel free to reach out — I&apos;m always open to discussing new
            projects, creative ideas, or opportunities.
          </motion.p>

          <motion.a
            variants={fadeUp}
            href={`mailto:${portfolio.email}`}
            className="flex items-center gap-2 text-[var(--accent-color)] transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] rounded break-all text-sm sm:text-base"
          >
            <Mail className="h-4 w-4 shrink-0" />
            {portfolio.email}
          </motion.a>

          <motion.div
            variants={fadeUp}
            className="grid w-full gap-4 sm:grid-cols-2"
          >
            <a
              href={portfolio.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GlowCard className="flex items-center gap-3 text-left">
                <Github className="h-6 w-6 text-[var(--foreground-custom)]" />
                <div>
                  <p className="font-semibold text-[var(--foreground-custom)]">
                    GitHub
                  </p>
                  <p className="text-xs text-[var(--muted-custom)]">
                    View my repositories
                  </p>
                </div>
              </GlowCard>
            </a>

            <a
              href={portfolio.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GlowCard className="flex items-center gap-3 text-left">
                <Linkedin className="h-6 w-6 text-[var(--foreground-custom)]" />
                <div>
                  <p className="font-semibold text-[var(--foreground-custom)]">
                    LinkedIn
                  </p>
                  <p className="text-xs text-[var(--muted-custom)]">
                    Connect with me
                  </p>
                </div>
              </GlowCard>
            </a>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-4 rounded-full border border-[var(--border-custom)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--accent-color)]"
          >
            ✨ Currently open to Frontend opportunities
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
