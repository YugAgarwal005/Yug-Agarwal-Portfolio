import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Trophy, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/src/lib/site";
import { usePortfolio } from "@/src/context/PortfolioContext";

function CountUpMetric({ target, suffix = "", active, reducedMotion }) {
  const [value, setValue] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setValue(target);
      return;
    }
    if (!active) return;

    const duration = 1400;
    const start = performance.now();
    let rafId = null;

    const step = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * target));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active, target, reducedMotion]);

  const finalLabel = `${target}${suffix}`;
  const currentLabel = `${value}${suffix}`;

  return (
    <span className="relative inline-block tabular-nums">
      {/* Reserve final width so digits never jitter */}
      <span className="invisible select-none" aria-hidden="true">
        {finalLabel}
      </span>
      <span className="absolute inset-0">{currentLabel}</span>
    </span>
  );
}

export default function StatsStrip() {
  const stripRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);
  const { prefersReducedMotion, scrollToSection } = usePortfolio();

  useEffect(() => {
    if (prefersReducedMotion) {
      setHasEntered(true);
      return;
    }
    const el = stripRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const metrics = [
    {
      label: "Codeforces",
      sublabel: "Specialist",
      value: 1554,
      suffix: "",
      href: siteConfig.links.codeforces,
      external: true,
    },
    {
      label: "CodeChef",
      sublabel: "4-Star",
      value: 1812,
      suffix: "",
      href: siteConfig.links.codechef,
      external: true,
    },
    {
      label: "LeetCode",
      sublabel: "Knight",
      value: 1914,
      suffix: "",
      href: siteConfig.links.leetcode,
      external: true,
    },
    {
      label: "Problems Solved",
      sublabel: "Across Global Judges",
      value: 1500,
      suffix: "+",
      href: "#cp",
      external: false,
    },
  ];

  return (
    <section
      id="stats"
      ref={stripRef}
      className="relative py-10 sm:py-14"
      aria-labelledby="stats-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="eyebrow-label" style={{ color: "var(--accent)" }}>
                01 — By the Numbers
              </div>
              <h2
                id="stats-heading"
                className="font-editorial text-2xl sm:text-3xl font-medium tracking-tight"
                style={{ color: "var(--text)" }}
              >
                Verified <em>Competitive</em> Standing
              </h2>
            </div>
          </div>

          {/* 4 Large Metric Cards + 5th Narrower ICPC Regionalist Accent Block */}
          <div className="grid grid-cols-2 lg:grid-cols-[1.12fr_1.12fr_1.12fr_1.12fr_0.92fr] gap-3 sm:gap-4">
            {metrics.map((m) => {
              const handleInternal = (e) => {
                if (!m.external) {
                  e.preventDefault();
                  scrollToSection("cp");
                }
              };
              return (
                <a
                  key={m.label}
                  href={m.href}
                  target={m.external ? "_blank" : undefined}
                  rel={m.external ? "noreferrer" : undefined}
                  onClick={handleInternal}
                  className="group col-span-1 flex flex-col justify-between p-4 sm:p-5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent-border)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="eyebrow-label truncate">{m.label}</span>
                    <ArrowUpRight
                      size={14}
                      className="shrink-0 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[var(--accent)]"
                    />
                  </div>

                  <div
                    className="font-editorial font-semibold tracking-tight leading-none my-3 sm:my-4 text-[var(--accent)]"
                    style={{
                      fontSize: "clamp(1.9rem, 3.2vw, 2.65rem)",
                    }}
                  >
                    <CountUpMetric
                      target={m.value}
                      suffix={m.suffix}
                      active={hasEntered}
                      reducedMotion={prefersReducedMotion}
                    />
                  </div>

                  <div className="text-xs sm:text-sm font-medium text-[var(--muted)]">
                    {m.sublabel}
                  </div>
                </a>
              );
            })}

            {/* 5th Narrower ICPC Regionalist x2 Accent Item */}
            <button
              type="button"
              onClick={() => scrollToSection("achievements")}
              className="group col-span-2 lg:col-span-1 text-left flex flex-col justify-between p-4 sm:p-5 rounded-xl cursor-pointer transition-all duration-200 hover:-translate-y-0.5 bg-[var(--surface-2)] border border-[var(--accent-border)] hover:border-[var(--accent)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="eyebrow-label text-[var(--accent)]">
                  ICPC
                </span>
                <Trophy size={15} className="text-[var(--accent)]" />
              </div>

              <div className="my-2.5 sm:my-3">
                <div className="font-editorial font-semibold tracking-tight leading-tight text-lg sm:text-xl text-[var(--text)]">
                  Regionalist <em className="not-italic text-[var(--accent)]">×2</em>
                </div>
                <p className="text-xs mt-1 leading-snug text-[var(--muted)]">
                  Amritapuri &amp; Kanpur 2026
                </p>
              </div>

              <div className="text-xs font-semibold inline-flex items-center gap-1 text-[var(--accent)]">
                <span>Milestones</span>
                <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
