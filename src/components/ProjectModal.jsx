import { motion, AnimatePresence } from "motion/react";
import { X, ExternalLink, Github, CheckCircle2, Layers, Cpu, BookOpen, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!project) return null;

  const caseStudy = project.caseStudy || {};

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#070913] border border-white/10 rounded-2xl sm:rounded-[2rem] shadow-2xl z-10 text-slate-100 my-4 sm:my-8 scrollbar-thin scrollbar-thumb-white/10"
          >
            {/* Header / Banner */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-4 sm:px-8 py-3.5 sm:py-5 bg-[#070913]/95 backdrop-blur-xl border-b border-white/10">
              <div>
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-indigo-400 font-mono">
                  {project.category || "Featured Project"}
                </span>
                <h3 className="text-xl sm:text-3xl font-extrabold tracking-tight text-white font-heading">
                  {project.title}
                </h3>
              </div>

              <button
                onClick={onClose}
                className="p-2 sm:p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5 transition-all"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-4 sm:p-8 space-y-6 sm:space-y-8">
              {/* Tagline & Quick Action Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 p-3.5 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/5">
                <p className="text-xs sm:text-base text-slate-300 font-medium leading-relaxed max-w-xl">
                  {project.tagline || project.description}
                </p>
                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold bg-white/10 hover:bg-white/15 text-white border border-white/10 transition-all active:scale-95"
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
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 transition-all active:scale-95"
                    >
                      <ExternalLink size={13} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Problem & Solution Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider">
                    <AlertCircle size={16} />
                    <span>The Problem</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {caseStudy.problem || project.description}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                    <CheckCircle2 size={16} />
                    <span>The Solution</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {caseStudy.solution || project.description}
                  </p>
                </div>
              </div>

              {/* Architecture */}
              {caseStudy.architecture && (
                <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
                    <Layers size={16} />
                    <span>System Architecture</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {caseStudy.architecture}
                  </p>
                </div>
              )}

              {/* Key Features */}
              {caseStudy.keyFeatures && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <Cpu size={16} className="text-indigo-400" />
                    <span>Key Technical Features</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {caseStudy.keyFeatures.map((feat, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-sm text-slate-300 flex items-start gap-3"
                      >
                        <div className="size-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technical Challenges */}
              {caseStudy.technicalChallenges && (
                <div className="p-6 rounded-2xl bg-amber-500/5 border border-amber-500/10 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    Key Technical Challenges & Overcoming Them
                  </div>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {caseStudy.technicalChallenges.map((ch, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-amber-400 font-mono font-bold">•</span>
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies Used */}
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Technologies & Frameworks
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, idx) => (
                    <Badge
                      key={idx}
                      variant="secondary"
                      className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white/5 text-slate-200 border border-white/10"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Learnings */}
              {caseStudy.learnings && (
                <div className="p-5 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 flex items-start gap-3 text-sm text-slate-300">
                  <BookOpen size={18} className="text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block mb-1">Key Takeaway & Learnings:</span>
                    <span>{caseStudy.learnings}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Row */}
            <div className="px-6 sm:px-8 py-4 bg-[#070913]/95 border-t border-white/10 flex justify-end">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-white/10 hover:bg-white/15 text-white transition-all"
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
