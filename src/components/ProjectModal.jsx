import { motion, AnimatePresence } from "motion/react";
import { X, ExternalLink, Github, CheckCircle2, Layers, Cpu, BookOpen, AlertCircle } from "lucide-react";

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!project) return null;

  const caseStudy = project.caseStudy || {};

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-gray-900/50 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-gray-200 rounded-xl shadow-xl z-10 text-gray-900 my-4"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-gray-200">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 font-mono">
                  {project.category || "Case Study"}
                </span>
                <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-gray-900">
                  {project.title}
                </h3>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-5 sm:p-6 space-y-6">
              {/* Tagline & Quick Action Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg bg-gray-50 border border-gray-200">
                <p className="text-xs sm:text-sm text-gray-700 font-normal leading-relaxed max-w-xl">
                  {project.tagline || project.description}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 transition-colors"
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
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-xs"
                    >
                      <ExternalLink size={13} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Problem & Solution Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-gray-50 border border-gray-200 space-y-2">
                  <div className="flex items-center gap-1.5 text-rose-600 text-xs font-semibold uppercase tracking-wider">
                    <AlertCircle size={14} />
                    <span>The Problem</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {caseStudy.problem || project.description}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-gray-50 border border-gray-200 space-y-2">
                  <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-semibold uppercase tracking-wider">
                    <CheckCircle2 size={14} />
                    <span>The Solution</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {caseStudy.solution || project.description}
                  </p>
                </div>
              </div>

              {/* Architecture */}
              {caseStudy.architecture && (
                <div className="p-4 rounded-lg bg-gray-50 border border-gray-200 space-y-2">
                  <div className="flex items-center gap-1.5 text-blue-600 text-xs font-semibold uppercase tracking-wider">
                    <Layers size={14} />
                    <span>System Architecture</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {caseStudy.architecture}
                  </p>
                </div>
              )}

              {/* Key Features */}
              {caseStudy.keyFeatures && (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-700">
                    <Cpu size={14} className="text-blue-600" />
                    <span>Key Technical Features</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {caseStudy.keyFeatures.map((feat, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-lg bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-700 flex items-start gap-2.5"
                      >
                        <div className="size-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technical Challenges */}
              {caseStudy.technicalChallenges && (
                <div className="p-4 rounded-lg bg-amber-50/70 border border-amber-200 space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                    Key Technical Challenges & Solutions
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-amber-900">
                    {caseStudy.technicalChallenges.map((ch, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-amber-600 font-mono font-bold">•</span>
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies Used */}
              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-gray-700">
                  Technologies & Frameworks
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Learnings */}
              {caseStudy.learnings && (
                <div className="p-4 rounded-lg bg-blue-50/60 border border-blue-200 flex items-start gap-2.5 text-xs sm:text-sm text-blue-950">
                  <BookOpen size={16} className="text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block mb-0.5">Key Engineering Learnings:</span>
                    <span>{caseStudy.learnings}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Row */}
            <div className="px-5 sm:px-6 py-3.5 bg-gray-50 border-t border-gray-200 flex justify-end">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-white hover:bg-gray-100 text-gray-700 border border-gray-200 transition-colors cursor-pointer"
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
