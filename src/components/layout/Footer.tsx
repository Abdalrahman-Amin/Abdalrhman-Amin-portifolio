"use client";

import { portfolio } from "@/data/portfolio";
import { ArrowUp } from "lucide-react";

export function Footer() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="border-t border-[var(--border-custom)] bg-[var(--background-custom)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-[var(--muted-custom)]">
            Built with ❤️ by {portfolio.name} · {new Date().getFullYear()}
          </p>
          <p className="font-mono text-xs text-[var(--muted-custom)]">
            Next.js • TypeScript • Tailwind • Framer Motion
          </p>
        </div>
      </div>

      {/* Back to top */}
      <button
        onClick={scrollToTop}
        className="fixed right-4 bottom-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-custom)] bg-[var(--surface)] text-[var(--foreground-custom)] shadow-lg transition-colors hover:bg-[var(--surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] md:right-8 md:bottom-8"
        aria-label="Back to top"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </footer>
  );
}
