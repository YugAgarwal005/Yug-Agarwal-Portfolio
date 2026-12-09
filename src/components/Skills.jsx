import { motion } from "motion/react";
import { Code, Layout, Server, Database, Wrench, Layers } from "lucide-react";
import { siteConfig } from "@/src/lib/site";
import { usePortfolio } from "@/src/context/PortfolioContext";

function getCategoryIcon(name) {
  switch (name) {
    case "Languages":
      return <Code size={17} style={{ color: "var(--accent)" }} />;
    case "Frontend":
      return <Layout size={17} style={{ color: "var(--accent)" }} />;
    case "Backend & APIs":
      return <Server size={17} style={{ color: "var(--accent)" }} />;
    case "Databases":
      return <Database size={17} style={{ color: "var(--accent)" }} />;
    case "Tools & Platforms":
      return <Wrench size={17} style={{ color: "var(--accent)" }} />;
    default:
      return <Layers size={17} style={{ color: "var(--accent)" }} />;
  }
}

export default function Skills() {
  const { skillCategories } = siteConfig;
  const { prefersReducedMotion } = usePortfolio();

  return (
    <section
      id="skills"
      className="relative py-14 sm:py-20"
      aria-labelledby="skills-heading"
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
              05 — Technical Skills
            </div>
            <h2
              id="skills-heading"
              className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight"
              style={{ color: "var(--text)" }}
            >
              Core <em>Competencies</em> &amp; Tools
            </h2>
            <p
              className="text-sm sm:text-base max-w-2xl leading-relaxed"
              style={{ color: "var(--muted)" }}
            >
              Practical full-stack development and computer science fundamentals, focused on clean architecture, performance, and maintainability.
            </p>
          </motion.div>

          {/* 5 Category Panels with Gold-Hover Skill Chips */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {skillCategories.map((cat, idx) => (
              <motion.div
                key={cat.name}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`p-5 sm:p-6 rounded-xl flex flex-col justify-between transition-colors duration-200 bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] ${
                  idx === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg shrink-0 bg-[var(--surface-2)] border border-[var(--border)]">
                      {getCategoryIcon(cat.name)}
                    </div>
                    <h3 className="font-editorial text-xl font-medium tracking-tight text-[var(--text)]">
                      {cat.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-md text-xs font-semibold transition-colors duration-150 bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
