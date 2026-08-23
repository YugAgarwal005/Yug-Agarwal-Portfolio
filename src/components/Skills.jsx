import { motion } from "motion/react";
import { siteConfig } from "@/src/lib/site";
import { Code, Layout, Server, Database, Wrench, Layers } from "lucide-react";

export default function Skills() {
  const { skillCategories } = siteConfig;

  const getCategoryIcon = (name) => {
    switch (name) {
      case "Languages":
        return <Code size={20} className="text-blue-400" />;
      case "Frontend":
        return <Layout size={20} className="text-cyan-400" />;
      case "Backend & APIs":
        return <Server size={20} className="text-indigo-400" />;
      case "Databases":
        return <Database size={20} className="text-emerald-400" />;
      case "Tools & Platforms":
        return <Wrench size={20} className="text-amber-400" />;
      default:
        return <Layers size={20} className="text-slate-400" />;
    }
  };

  return (
    <section id="skills" className="container mx-auto px-3 sm:px-4 py-12 sm:py-20 relative scroll-mt-24 sm:scroll-mt-28">
      <div className="flex flex-col gap-8 sm:gap-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-2 sm:space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-cyan-400">
            <Layers size={13} />
            <span>Technical Stack</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading text-white">
            Core Competencies & Tools
          </h2>
          <p className="text-slate-400 max-w-2xl text-xs sm:text-base md:text-lg font-light leading-relaxed">
            Practical full-stack development and computer science foundation, focused on clean architecture, performance, and maintainability.
          </p>
        </motion.div>

        {/* 2-Column Responsive Categories Grid on Mobile */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className={`p-3.5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-slate-900/40 backdrop-blur-xl border border-white/5 hover:border-white/10 hover:bg-slate-900/60 transition-all duration-300 shadow-xl space-y-3 sm:space-y-6 flex flex-col justify-between ${
                idx === 4 ? "col-span-2 md:col-span-1" : "col-span-1"
              }`}
            >
              <div className="space-y-2.5 sm:space-y-4">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 shrink-0">
                    <div className="scale-75 sm:scale-100">{getCategoryIcon(cat.name)}</div>
                  </div>
                  <h3 className="text-xs sm:text-lg lg:text-xl font-bold text-white font-heading tracking-tight truncate">
                    {cat.name}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5 sm:gap-2.5 pt-1 sm:pt-2">
                  {cat.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 sm:px-3.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/5 text-[10px] sm:text-xs md:text-sm font-semibold text-slate-200 transition-colors shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="h-0.5 sm:h-1 w-8 sm:w-12 bg-white/10 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
