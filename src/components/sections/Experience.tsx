"use client";

import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey"
        />

        <div className="relative mx-auto max-w-2xl">
          {/* Timeline line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute top-0 left-4 h-full w-px origin-top bg-gradient-to-b from-[var(--accent-color)] to-[var(--accent-warm)] sm:left-1/2"
          />

          {portfolio.experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative mb-10 pl-10 sm:mb-12 sm:pl-0"
            >
              {/* Dot */}
              <div className="absolute left-2 top-1 h-3 w-3 rounded-full border-2 border-[var(--accent-color)] bg-[var(--background-custom)] sm:left-1/2 sm:-translate-x-1/2" />

              {/* Card */}
              <div className="rounded-2xl border border-[var(--border-custom)] bg-[var(--surface)] p-5 sm:ml-[55%] sm:p-6">
                <span className="font-mono text-xs text-[var(--accent-color)]">
                  {exp.period}
                </span>
                <h3 className="mt-1 font-heading text-lg font-bold text-[var(--foreground-custom)]">
                  {exp.role}
                </h3>
                <p className="text-sm text-[var(--muted-custom)]">
                  {exp.company}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted-custom)]">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
