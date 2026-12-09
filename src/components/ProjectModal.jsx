import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ExternalLink, Github, CheckCircle2, Layers, Cpu, BookOpen, AlertCircle } from "lucide-react";
import { usePortfolio } from "@/src/context/PortfolioContext";

export default function ProjectModal({ project, isOpen, onClose }) {
  const { prefersReducedMotion } = usePortfolio();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!project) return null;

  const caseStudy = project.caseStudy || {};

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          data-lenis-prevent
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 backdrop-blur-sm"
            style={{ backgroundColor: "rgba(11, 14, 17, 0.78)" }}
          />

          {/* Dark Surface Modal Container */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22 }}
            data-lenis-prevent
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl z-10 my-4"
            style={{
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border-strong)",
              color: "var(--text)",
              boxShadow: "0 28px 70px -20px rgba(0, 0, 0, 0.85)",
            }}
          >
            {/* Sticky Header */}
            <div
              className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-6 py-4 backdrop-blur-md"
              style={{
                backgroundColor: "rgba(18, 22, 27, 0.92)",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <div>
                <span className="eyebrow-label" style={{ color: "var(--accent)" }}>
                  {project.category || "Case Study"}
                </span>
                <h3
                  id="case-study-title"
                  className="font-editorial text-xl sm:text-2xl font-medium tracking-tight mt-0.5"
                  style={{ color: "var(--text)" }}
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg cursor-pointer transition-colors bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--border)] hover:border-[var(--accent-border)] hover:text-[var(--text)]"
                aria-label="Close case study"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-5 sm:p-6 space-y-6">
              {/* Tagline & Quick Action Row */}
              <div
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl"
                style={{
                  backgroundColor: "var(--surface-2)",
                  border: "1px solid var(--border)",
                }}
              >
                <p
                  className="text-xs sm:text-sm leading-relaxed max-w-xl"
                  style={{ color: "var(--text)" }}
                >
                  {project.tagline || project.description}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors bg-[var(--surface)] text-[var(--text)] border border-[var(--border-strong)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                    >
                      <Github size={13} />
                      <span>Source</span>
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[#0b0e11]"
                    >
                      <ExternalLink size={13} />
                      <span>Live App</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Problem & Solution Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  className="p-4 rounded-xl space-y-2"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div className="flex items-center gap-1.5 eyebrow-label" style={{ color: "var(--accent)" }}>
                    <AlertCircle size={14} />
                    <span>The Problem</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {caseStudy.problem || project.description}
                  </p>
                </div>

                <div
                  className="p-4 rounded-xl space-y-2"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div className="flex items-center gap-1.5 eyebrow-label" style={{ color: "var(--accent-2)" }}>
                    <CheckCircle2 size={14} />
                    <span>The Solution</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {caseStudy.solution || project.description}
                  </p>
                </div>
              </div>

              {/* Architecture */}
              {caseStudy.architecture && (
                <div
                  className="p-4 rounded-xl space-y-2"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div className="flex items-center gap-1.5 eyebrow-label" style={{ color: "var(--accent)" }}>
                    <Layers size={14} />
                    <span>System Architecture</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {caseStudy.architecture}
                  </p>
                </div>
              )}

              {/* Key Features */}
              {caseStudy.keyFeatures && (
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 eyebrow-label" style={{ color: "var(--text)" }}>
                    <Cpu size={14} style={{ color: "var(--accent)" }} />
                    <span>Key Technical Features</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {caseStudy.keyFeatures.map((feat, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl text-xs sm:text-sm flex items-start gap-2.5 leading-relaxed"
                        style={{
                          backgroundColor: "var(--surface-2)",
                          border: "1px solid var(--border)",
                          color: "var(--muted)",
                        }}
                      >
                        <span
                          className="size-1.5 rounded-full mt-2 shrink-0"
                          style={{ backgroundColor: "var(--accent)" }}
                        />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technical Challenges */}
              {caseStudy.technicalChallenges && (
                <div
                  className="p-4 rounded-xl space-y-2.5"
                  style={{
                    backgroundColor: "rgba(240, 180, 76, 0.06)",
                    border: "1px solid var(--accent-border)",
                  }}
                >
                  <div className="eyebrow-label" style={{ color: "var(--accent)" }}>
                    Key Technical Challenges &amp; Solutions
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm leading-relaxed" style={{ color: "var(--text)" }}>
                    {caseStudy.technicalChallenges.map((ch, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span style={{ color: "var(--accent)" }} className="font-semibold">·</span>
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies Used */}
              <div className="space-y-2.5">
                <div className="eyebrow-label" style={{ color: "var(--text)" }}>
                  Technologies &amp; Frameworks
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-xs font-semibold"
                      style={{
                        backgroundColor: "var(--surface-2)",
                        color: "var(--text)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Learnings */}
              {caseStudy.learnings && (
                <div
                  className="p-4 rounded-xl flex items-start gap-3 text-xs sm:text-sm leading-relaxed"
                  style={{
                    backgroundColor: "var(--surface-2)",
                    border: "1px solid var(--border)",
                    color: "var(--muted)",
                  }}
                >
                  <BookOpen size={16} className="shrink-0 mt-0.5" style={{ color: "var(--accent-2)" }} />
                  <div>
                    <span className="font-semibold block mb-1" style={{ color: "var(--text)" }}>
                      Key Engineering Learnings
                    </span>
                    <span>{caseStudy.learnings}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Row */}
            <div
              className="px-5 sm:px-6 py-3.5 flex justify-end"
              style={{
                backgroundColor: "var(--surface-2)",
                borderTop: "1px solid var(--border)",
              }}
            >
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors bg-[var(--surface)] text-[var(--text)] border border-[var(--border-strong)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
              >
                Close Case Study
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
