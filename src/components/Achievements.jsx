import { motion } from "motion/react";
import { Award, Trophy, Medal } from "lucide-react";
import { siteConfig } from "@/src/lib/site";
import { usePortfolio } from "@/src/context/PortfolioContext";

function getAchievementIcon(index, type) {
  if (index === 0) return <Trophy size={15} style={{ color: "var(--accent)" }} />;
  const normalized = (type || "").toLowerCase();
  if (normalized.includes("national") || normalized.includes("global")) {
    return <Medal size={15} style={{ color: "var(--accent)" }} />;
  }
  return <Award size={15} style={{ color: "var(--accent)" }} />;
}

export default function Achievements() {
  const { achievements } = siteConfig;
  const { prefersReducedMotion } = usePortfolio();

  return (
    <section
      id="achievements"
      className="relative py-14 sm:py-20"
      aria-labelledby="achievements-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="flex flex-col gap-8 sm:gap-10">
          {/* Editorial Section Header */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5"
          >
            <div className="eyebrow-label" style={{ color: "var(--accent)" }}>
              02 — Achievements
            </div>
            <h2
              id="achievements-heading"
              className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight"
              style={{ color: "var(--text)" }}
            >
              Milestones &amp; <em>Standings</em>
            </h2>
            <p
              className="text-sm sm:text-base max-w-2xl leading-relaxed"
              style={{ color: "var(--muted)" }}
            >
              Verified ICPC regional qualifications, global competitive programming standings, and national engineering challenge finishes.
            </p>
          </motion.div>

          {/* 7 Cards Grid: 4 on Row 1, 3 on Row 2 on Desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {achievements.map((item, idx) => {
              const isHeadline = idx === 0;
              return (
                <motion.article
                  key={`${item.event}-${item.title}`}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative rounded-xl p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 overflow-hidden border ${
                    isHeadline
                      ? "bg-[var(--surface-2)] border-[var(--accent-border)] hover:border-[var(--accent)]"
                      : "bg-[var(--surface)] border-[var(--border)] hover:border-[var(--accent-border)]"
                  }`}
                >
                  {/* Gold hairline top accent bar */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[1.5px] ${
                      isHeadline ? "bg-[var(--accent)]" : "bg-[rgba(240,180,76,0.42)]"
                    }`}
                  />

                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`eyebrow-label truncate ${
                          isHeadline ? "text-[var(--accent)]" : "text-[var(--muted)]"
                        }`}
                      >
                        {item.type}
                      </span>
                      <span className="shrink-0 opacity-85 group-hover:opacity-100 transition-opacity">
                        {getAchievementIcon(idx, item.type)}
                      </span>
                    </div>

                    <div>
                      <h3
                        className={`font-editorial text-xl font-medium tracking-tight leading-snug transition-colors group-hover:text-[var(--accent)] ${
                          isHeadline ? "text-[var(--accent)]" : "text-[var(--text)]"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <div className="text-xs sm:text-[13px] font-semibold mt-1 leading-snug text-[var(--text)]">
                        {item.event}
                        <span className="font-normal text-[var(--muted)]">
                          {" "}· {item.organization}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-[13px] leading-relaxed pt-3 text-[var(--muted)] border-t border-[var(--border)]">
                      {item.highlight}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
