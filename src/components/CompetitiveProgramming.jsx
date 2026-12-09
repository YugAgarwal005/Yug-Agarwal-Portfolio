import { motion } from "motion/react";
import { Code2, Terminal, Flame, ExternalLink, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/src/lib/site";
import { usePortfolio } from "@/src/context/PortfolioContext";

export default function CompetitiveProgramming() {
  const { cpStats } = siteConfig;
  const { prefersReducedMotion } = usePortfolio();

  const platforms = [
    {
      name: cpStats.codeforces.title,
      rank: cpStats.codeforces.rank,
      maxRating: cpStats.codeforces.maxRating,
      solved: cpStats.codeforces.solved,
      url: cpStats.codeforces.url,
      icon: <Code2 size={18} />,
      badge: "Specialist",
    },
    {
      name: cpStats.codechef.title,
      rank: cpStats.codechef.rank,
      maxRating: cpStats.codechef.maxRating,
      solved: cpStats.codechef.solved,
      url: cpStats.codechef.url,
      icon: <Flame size={18} />,
      badge: "4-Star Coder",
    },
    {
      name: cpStats.leetcode.title,
      rank: cpStats.leetcode.rank,
      maxRating: cpStats.leetcode.maxRating,
      solved: cpStats.leetcode.solved,
      url: cpStats.leetcode.url,
      icon: <Terminal size={18} />,
      badge: "Knight",
    },
  ];

  return (
    <section
      id="cp"
      className="relative py-14 sm:py-20"
      aria-labelledby="cp-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="flex flex-col gap-8 sm:gap-10">
          {/* Editorial Section Header */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="eyebrow-label" style={{ color: "var(--accent)" }}>
                04 — Competitive Programming
              </div>
              <h2
                id="cp-heading"
                className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight"
                style={{ color: "var(--text)" }}
              >
                Algorithmic <em>Rigor</em>
              </h2>
              <p
                className="text-sm sm:text-base max-w-2xl leading-relaxed"
                style={{ color: "var(--muted)" }}
              >
                Demonstrated mastery over data structures, dynamic programming, graph algorithms, and timed problem solving across global judges.
              </p>
            </div>

            <a
              href={siteConfig.links.codolio}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] self-start md:self-auto"
            >
              <span>View Codolio Profile</span>
              <ArrowUpRight size={14} />
            </a>
          </motion.div>

          {/* 3 Platform Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {platforms.map((p, idx) => (
              <motion.a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col justify-between p-5 sm:p-6 rounded-xl transition-all duration-200 hover:-translate-y-1 bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent-border)]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="p-2.5 rounded-lg bg-[var(--surface-2)] text-[var(--accent)] border border-[var(--border)]">
                      {p.icon}
                    </div>
                    <span
                      className="eyebrow-label px-2.5 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]"
                      style={{ fontSize: "11px" }}
                    >
                      {p.badge}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-editorial text-2xl font-medium tracking-tight flex items-center justify-between transition-colors text-[var(--text)] group-hover:text-[var(--accent)]">
                      <span>{p.name}</span>
                      <ExternalLink
                        size={14}
                        className="shrink-0 opacity-50 group-hover:opacity-100 transition-opacity text-[var(--accent)]"
                      />
                    </h3>
                    <div className="text-sm font-medium" style={{ color: "var(--muted)" }}>
                      {p.rank}
                    </div>
                  </div>

                  <div
                    className="pt-4 grid grid-cols-2 gap-3"
                    style={{ borderTop: "1px solid var(--border)" }}
                  >
                    <div
                      className="p-3 rounded-lg"
                      style={{
                        backgroundColor: "var(--surface-2)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <span className="eyebrow-label block" style={{ fontSize: "10px" }}>
                        Peak Rating
                      </span>
                      <span
                        className="font-editorial text-xl font-semibold tabular-nums mt-1 block"
                        style={{ color: "var(--accent)" }}
                      >
                        {p.maxRating}
                      </span>
                    </div>

                    <div
                      className="p-3 rounded-lg"
                      style={{
                        backgroundColor: "var(--surface-2)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <span className="eyebrow-label block" style={{ fontSize: "10px" }}>
                        Solved
                      </span>
                      <span
                        className="font-editorial text-xl font-semibold tabular-nums mt-1 block"
                        style={{ color: "var(--text)" }}
                      >
                        {p.solved}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className="mt-5 pt-3.5 flex items-center text-xs font-semibold transition-colors"
                  style={{
                    borderTop: "1px solid var(--border)",
                    color: "var(--accent)",
                  }}
                >
                  <span>View profile</span>
                  <ArrowUpRight
                    size={14}
                    className="ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
