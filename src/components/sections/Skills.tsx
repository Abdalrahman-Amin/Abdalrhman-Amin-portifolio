"use client";

import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillBadge } from "@/components/ui/SkillBadge";
import { motion } from "framer-motion";

const stagger = {
  visible: { transition: { staggerChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          title="Skills & Tools"
          subtitle="Technologies I work with"
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(portfolio.skills).map(([category, skills]) => (
            <motion.div
              key={category}
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="rounded-2xl border border-[var(--border-custom)] bg-[var(--surface)] p-6"
            >
              <h3 className="mb-4 font-heading text-lg font-semibold text-[var(--foreground-custom)]">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <motion.div key={skill} variants={fadeUp}>
                    <SkillBadge name={skill} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
