import { motion } from "motion/react";
import { siteConfig } from "@/src/lib/site";
import { Award, Sparkles } from "lucide-react";

export default function Achievements() {
  const { achievements } = siteConfig;

  return (
    <section id="achievements" className="py-12 sm:py-16 relative scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="flex flex-col gap-8 sm:gap-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="space-y-2"
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600">
              <Award size={13} />
              <span>Milestones & Standings</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
              Achievements & Milestones
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl font-normal leading-relaxed">
              Verified competitive programming contest standings, global percentile rankings, and rating milestones.
            </p>
          </motion.div>

          {/* 2-Column Responsive Milestone Cards Grid on Mobile, 4 on Desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {achievements.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="p-4 sm:p-5 rounded-xl bg-white border border-gray-200 hover:border-gray-300 hover:shadow-xs transition-all duration-200 group flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-blue-600 font-mono truncate">
                      {item.type}
                    </span>
                    <Sparkles size={13} className="text-blue-500 opacity-60 group-hover:opacity-100 transition-opacity shrink-0" />
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight group-hover:text-blue-600 transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <div className="text-xs font-medium text-gray-600 mt-0.5 leading-tight">
                      {item.event} <span className="text-gray-400 font-normal block sm:inline">• {item.organization}</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-500 leading-relaxed pt-2 border-t border-gray-100 line-clamp-3 sm:line-clamp-none">
                    {item.highlight}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
