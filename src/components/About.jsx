import { motion } from "motion/react";
import { Terminal, Code2, Users } from "lucide-react";
import { usePortfolio } from "@/src/context/PortfolioContext";

const HIGHLIGHTS = [
  {
    icon: Terminal,
    text: "Algorithms · 1,500+ solved",
  },
  {
    icon: Code2,
    text: "Full-stack · React, Node, TypeScript",
  },
  {
    icon: Users,
    text: "Community · CP Lead, Tech Society",
  },
];

export default function About() {
  const { prefersReducedMotion } = usePortfolio();

  return (
    <section
      id="about"
      className="relative py-12 sm:py-16"
      aria-labelledby="about-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="flex flex-col gap-6 sm:gap-8">
          {/* Editorial Section Header */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2"
          >
            <div className="eyebrow-label text-[var(--accent)]">
              07 — About
            </div>
            <h2
              id="about-heading"
              className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-[var(--text)]"
            >
              Hi, I&apos;m <em>Yug</em>.
            </h2>
          </motion.div>

          {/* Compact Two-Column Desktop Split (Paragraph Left, 3 Highlight Chips Stacked Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <motion.p
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 text-base sm:text-[17px] leading-relaxed text-[var(--muted)]"
            >
              I&apos;m a pre-final year IT student at IIIT Bhubaneswar who likes hard problems and well-built software. I&apos;ve solved 1,500+ problems, reached Codeforces Specialist, CodeChef 4★ and LeetCode Knight, and competed as an ICPC regionalist at Amritapuri and Kanpur in 2026. Beyond contests, I build full-stack products, a privacy-first browser extension and ML tools. I&apos;m currently looking for a software engineering internship.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:col-span-5 flex flex-col gap-2.5"
            >
              {HIGHLIGHTS.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-sm font-medium text-[var(--text)]"
                >
                  <span className="p-1.5 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] text-[var(--accent)] shrink-0">
                    <Icon size={15} aria-hidden="true" />
                  </span>
                  <span>{text}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
