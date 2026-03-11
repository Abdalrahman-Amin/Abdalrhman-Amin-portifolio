"use client";

import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlowCard } from "@/components/ui/GlowCard";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function Projects() {
  const featured = portfolio.projects.filter((p) => p.featured);
  const other = portfolio.projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          title="Projects"
          subtitle="Things I've built"
        />

        {/* Featured Projects */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 md:grid-cols-2"
        >
          {featured.map((project) => (
            <motion.div key={project.id} variants={fadeUp}>
              <GlowCard className="flex h-full flex-col">
                {/* Tech badges */}
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[var(--surface-alt)] px-2.5 py-1 font-mono text-xs text-[var(--accent-color)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Content */}
                <h3 className="font-heading text-xl font-bold text-[var(--foreground-custom)]">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted-custom)]">
                  {project.description}
                </p>

                {/* Links */}
                <div className="mt-6 flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-[var(--muted-custom)] transition-colors hover:text-[var(--foreground-custom)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] rounded"
                    aria-label={`View ${project.title} source on GitHub`}
                  >
                    <Github className="h-4 w-4" />
                    Source
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-[var(--muted-custom)] transition-colors hover:text-[var(--foreground-custom)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] rounded"
                      aria-label={`View ${project.title} live demo`}
                    >
                      <ExternalLink className="h-4 w-4" />
                      Demo
                    </a>
                  )}
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Other Projects */}
        {other.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-10"
          >
            <h3 className="mb-4 text-lg font-semibold text-[var(--foreground-custom)]">
              Other Projects
            </h3>
            <div className="space-y-3">
              {other.map((project) => (
                <div
                  key={project.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border-custom)] bg-[var(--surface)] px-4 py-3 sm:px-5 sm:py-4"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[var(--foreground-custom)]">
                      {project.title}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-x-2 gap-y-1">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-xs text-[var(--muted-custom)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--muted-custom)] transition-colors hover:text-[var(--foreground-custom)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] rounded"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github className="h-5 w-5" />
                  </a>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
