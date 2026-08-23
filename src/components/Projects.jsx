import { useState } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Globe, Package, Trophy, Folder, Code2, Sparkles, BookOpen, ArrowRight } from "lucide-react";
import projects from "@/content/projects.json";
import ProjectModal from "./ProjectModal";

const getProjectIcon = (title) => {
  const normalized = title.toLowerCase();
  if (normalized.includes("codebyte") || normalized.includes("code")) return <Code2 size={22} />;
  if (normalized.includes("inventory")) return <Package size={22} />;
  if (normalized.includes("contest") || normalized.includes("tracker")) return <Trophy size={22} />;
  return <Folder size={22} />;
};

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="container mx-auto px-3 sm:px-4 py-12 sm:py-20 relative scroll-mt-24 sm:scroll-mt-28">
      <div className="flex flex-col gap-8 sm:gap-12">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6"
        >
          <div className="space-y-2 sm:space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-indigo-400">
              <Sparkles size={13} />
              <span>Production Architecture</span>
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading text-white">
              Featured Software Projects
            </h2>
            <p className="text-slate-400 max-w-2xl text-xs sm:text-base md:text-lg font-light leading-relaxed">
              Full-stack platforms and tools built with production-ready architecture, secure authentication, and optimized database modeling.
            </p>
          </div>
        </motion.div>
        
        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex"
            >
              <Card className="group w-full flex flex-col justify-between border-white/5 bg-slate-900/40 backdrop-blur-xl hover:border-indigo-500/40 hover:bg-slate-900/70 transition-all duration-300 rounded-2xl sm:rounded-[2rem] shadow-xl overflow-hidden">
                <CardHeader className="p-4 sm:p-6 md:p-8 pb-3 sm:pb-4 space-y-3 sm:space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-indigo-950/40 text-indigo-400 border border-indigo-900/50 group-hover:scale-105 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      <div className="scale-85 sm:scale-100">{getProjectIcon(project.title)}</div>
                    </div>
                    {project.category && (
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-indigo-400 font-mono">
                        {project.category}
                      </span>
                    )}
                  </div>

                  <div>
                    <CardTitle className="text-lg sm:text-2xl font-bold tracking-tight text-white font-heading group-hover:text-indigo-300 transition-colors">
                      {project.title}
                    </CardTitle>
                    {project.tagline && (
                      <div className="text-[11px] sm:text-xs font-semibold text-slate-300 mt-0.5 sm:mt-1">
                        {project.tagline}
                      </div>
                    )}
                  </div>

                  <CardDescription className="text-slate-300 text-xs sm:text-sm leading-relaxed font-light line-clamp-3 sm:line-clamp-none">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-4 sm:p-6 md:p-8 pt-2 sm:pt-4 space-y-4 sm:space-y-6">
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1 sm:gap-1.5">
                    {project.tech.map((tech, j) => (
                      <Badge 
                        key={j} 
                        variant="secondary" 
                        className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-lg text-[10px] sm:text-[11px] font-medium bg-white/[0.04] text-slate-300 border border-white/5"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Interactive Action Buttons */}
                  <div className="pt-3 sm:pt-4 border-t border-white/5 space-y-2 sm:space-y-2.5">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="w-full flex items-center justify-center gap-1.5 sm:gap-2 py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-indigo-300 hover:text-indigo-200 border border-white/5 hover:border-indigo-500/30 transition-all active:scale-95"
                    >
                      <BookOpen size={13} />
                      <span>View Case Study</span>
                    </button>

                    <div className="flex gap-2 sm:gap-2.5 items-center">
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all active:scale-95 border border-white/5"
                      >
                        <Github size={13} />
                        <span>Source</span>
                      </a>
                      
                      {project.live && (
                        <a 
                          href={project.live} 
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20 transition-all active:scale-95 font-heading"
                        >
                          <ExternalLink size={13} />
                          <span>Live App</span>
                        </a>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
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
    </section>
  );
}

