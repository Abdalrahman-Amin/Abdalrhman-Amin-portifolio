"use client";

import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import Image from "next/image";

const stats = [
  { value: "20+", label: "GitHub Repos" },
  { value: "2+", label: "Years Experience" },
  { value: "100%", label: "Passion" },
];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title="About Me" subtitle="Get to know me better" />

        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex justify-center"
          >
            <div className="group relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[var(--accent-color)] to-[var(--accent-warm)] opacity-0 blur-sm transition-opacity group-hover:opacity-60" />
              <Image
                src={portfolio.avatar}
                alt={portfolio.name}
                width={380}
                height={380}
                sizes="(max-width: 768px) 280px, 380px"
                className="relative rounded-2xl border border-[var(--border-custom)] object-cover -rotate-2 transition-transform group-hover:rotate-0"
                priority
              />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="text-base leading-relaxed text-[var(--muted-custom)] sm:text-lg">
              {portfolio.about}
            </p>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[var(--border-custom)] bg-[var(--surface)] p-3 text-center sm:p-4"
                >
                  <p className="font-heading text-xl font-bold text-[var(--accent-color)] sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] text-[var(--muted-custom)] sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
