import { motion } from "motion/react";
import { siteConfig } from "@/src/lib/site";
import { Award, Sparkles } from "lucide-react";

export default function Achievements() {
  const { achievements } = siteConfig;

  return (
    <section id="achievements" className="container mx-auto px-3 sm:px-4 py-12 sm:py-20 relative scroll-mt-24 sm:scroll-mt-28">
      <div className="flex flex-col gap-8 sm:gap-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-2 sm:space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-amber-400">
            <Award size={13} />
            <span>Milestones & Impact</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading text-white">
            Achievements & Milestones
          </h2>
          <p className="text-slate-400 max-w-2xl text-xs sm:text-base md:text-lg font-light leading-relaxed">
            Verified competitive programming contest standings, global percentile rankings, and rating milestones.
          </p>
        </motion.div>

        {/* 2-Column Responsive Milestone Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="p-3.5 sm:p-6 rounded-2xl sm:rounded-3xl bg-slate-900/40 backdrop-blur-xl border border-white/5 hover:border-amber-500/30 hover:bg-slate-900/60 transition-all duration-300 shadow-lg group flex flex-col justify-between"
            >
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-amber-400 font-mono truncate">
                    {item.type}
                  </span>
                  <Sparkles size={13} className="text-amber-400 opacity-60 group-hover:opacity-100 transition-opacity shrink-0" />
                </div>

                <div>
                  <h3 className="text-base sm:text-xl lg:text-2xl font-extrabold text-white font-heading tracking-tight group-hover:text-amber-300 transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <div className="text-[11px] sm:text-sm font-semibold text-slate-300 mt-0.5 sm:mt-1 leading-tight">
                    {item.event} <span className="text-slate-400 font-normal block sm:inline">• {item.organization}</span>
                  </div>
                </div>

                <p className="text-[10px] sm:text-xs text-slate-400 leading-relaxed pt-2 sm:pt-3 border-t border-white/5 line-clamp-3 sm:line-clamp-none">
                  {item.highlight}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

