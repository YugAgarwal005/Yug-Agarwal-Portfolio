import { useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, Github, Code2, Package, Trophy, Folder, Sparkles, BookOpen, Shield, Cpu } from "lucide-react";
import projects from "@/content/projects.json";
import ProjectModal from "./ProjectModal";

const getProjectIcon = (title) => {
  const normalized = title.toLowerCase();
  if (normalized.includes("codebyte") || normalized.includes("code")) return <Code2 size={20} />;
  if (normalized.includes("leaklens") || normalized.includes("dlp")) return <Shield size={20} />;
  if (normalized.includes("cfrater") || normalized.includes("rater")) return <Cpu size={20} />;
  if (normalized.includes("inventory")) return <Package size={20} />;
  if (normalized.includes("contest") || normalized.includes("tracker")) return <Trophy size={20} />;
  return <Folder size={20} />;
};

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-12 sm:py-16 relative scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="flex flex-col gap-8 sm:gap-10">
          {/* Section Header */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600">
                <Sparkles size={13} />
                <span>Production Architecture</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
                Featured Software Projects
              </h2>
              <p className="text-sm sm:text-base text-gray-600 max-w-2xl font-normal leading-relaxed">
                Full-stack platforms, a privacy-first browser extension, and an ML-powered tool built with production-ready architecture and disciplined engineering.
              </p>
            </div>
          </motion.div>
          
          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex"
              >
                <div className="w-full flex flex-col justify-between bg-white border border-gray-200 hover:border-gray-300 rounded-xl p-5 sm:p-6 transition-all duration-200 hover:shadow-xs">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="p-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-100 shrink-0">
                        {getProjectIcon(project.title)}
                      </div>
                      {project.category && (
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600 font-mono text-right">
                          {project.category}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-lg font-bold tracking-tight text-gray-900">
                        {project.title}
                      </h3>
                      {project.tagline && (
                        <div className="text-xs font-medium text-gray-600 mt-1">
                          {project.tagline}
                        </div>
                      )}
                    </div>

                    <p className="text-sm text-gray-600 leading-relaxed font-normal line-clamp-3 sm:line-clamp-none">
                      {project.description}
                    </p>

                    {/* Tech stack badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tech.map((tech, j) => (
                        <span 
                          key={j} 
                          className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-5 mt-5 border-t border-gray-100 space-y-2">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 transition-colors cursor-pointer"
                    >
                      <BookOpen size={13} />
                      <span>View Case Study</span>
                    </button>

                    <div className="flex gap-2 items-center">
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 transition-colors"
                      >
                        <Github size={13} />
                        <span>Source</span>
                      </a>
                      
                      {project.live && (
                        <a 
                          href={project.live} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-xs"
                        >
                          <ExternalLink size={13} />
                          <span>Live App</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Case Study Modal */}
        <ProjectModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}
