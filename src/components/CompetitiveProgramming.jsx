import { motion } from "motion/react";
import { siteConfig } from "@/src/lib/site";
import { Code2, Trophy, Terminal, Flame, ExternalLink, CheckCircle, ArrowUpRight } from "lucide-react";

export default function CompetitiveProgramming() {
  const { cpStats } = siteConfig;

  const platforms = [
    {
      name: cpStats.codeforces.title,
      rank: cpStats.codeforces.rank,
      maxRating: cpStats.codeforces.maxRating,
      solved: cpStats.codeforces.solved,
      url: cpStats.codeforces.url,
      icon: <Code2 size={24} />,
      colorClass: "text-[#3B82F6] group-hover:text-[#60A5FA]",
      borderHover: "hover:border-blue-500/50",
      glowBg: "from-blue-600/10 to-indigo-600/5",
      badge: "Specialist",
      ratingLabel: "Peak Rating: 1554"
    },
    {
      name: cpStats.codechef.title,
      rank: cpStats.codechef.rank,
      maxRating: cpStats.codechef.maxRating,
      solved: cpStats.codechef.solved,
      url: cpStats.codechef.url,
      icon: <Flame size={24} />,
      colorClass: "text-[#A855F7] group-hover:text-[#C084FC]",
      borderHover: "hover:border-purple-500/50",
      glowBg: "from-purple-600/10 to-pink-600/5",
      badge: "4-Star Coder",
      ratingLabel: "Peak Rating: 1812"
    },
    {
      name: cpStats.leetcode.title,
      rank: "Max Rating 1840",
      maxRating: cpStats.leetcode.maxRating,
      solved: cpStats.leetcode.solved,
      url: cpStats.leetcode.url,
      icon: <Terminal size={24} />,
      colorClass: "text-[#F59E0B] group-hover:text-[#FBBF24]",
      borderHover: "hover:border-amber-500/50",
      glowBg: "from-amber-600/10 to-orange-600/5",
      badge: "500+ Solved",
      ratingLabel: "Peak Rating: 1840"
    }
  ];

  return (
    <section id="cp" className="container mx-auto px-3 sm:px-4 py-12 sm:py-20 relative scroll-mt-24 sm:scroll-mt-28">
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
              <Trophy size={13} />
              <span>Algorithmic Rigor</span>
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading text-white">
              Competitive Programming
            </h2>
            <p className="text-slate-400 max-w-2xl text-xs sm:text-base md:text-lg font-light leading-relaxed">
              Demonstrated mastery over data structures, dynamic programming, graph algorithms, and low-latency problem solving across leading global coding platforms.
            </p>
          </div>
          
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={siteConfig.links.codolio}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-all active:scale-95"
            >
              <span>View Codolio Profile</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </motion.div>

        {/* Platform Cards Grid: 2 Columns on Mobile, 3 Columns on LG */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6">
          {platforms.map((p, idx) => (
            <motion.a
              key={idx}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`group flex flex-col justify-between p-3.5 sm:p-6 md:p-8 rounded-2xl sm:rounded-[2rem] bg-slate-900/40 backdrop-blur-xl border border-white/5 ${p.borderHover} hover:bg-slate-900/70 transition-all duration-300 shadow-xl relative overflow-hidden ${
                idx === 2 ? "col-span-2 lg:col-span-1" : "col-span-1"
              }`}
            >
              <div className="space-y-3 sm:space-y-6">
                <div className="flex items-center justify-between gap-1">
                  <div className={`p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 ${p.colorClass} transition-colors shadow-inner`}>
                    <div className="scale-75 sm:scale-100">{p.icon}</div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold bg-white/5 border border-white/10 text-slate-300">
                    <span>{p.badge}</span>
                  </span>
                </div>

                <div className="space-y-1 sm:space-y-2">
                  <h3 className="text-base sm:text-xl lg:text-2xl font-bold text-white tracking-tight font-heading group-hover:text-indigo-300 transition-colors flex items-center justify-between">
                    <span>{p.name}</span>
                    <ExternalLink size={14} className="text-slate-500 group-hover:text-white transition-colors shrink-0" />
                  </h3>
                  <div className="text-xs sm:text-base font-semibold text-slate-300 truncate">{p.rank}</div>
                </div>

                <div className="pt-2.5 sm:pt-4 border-t border-white/5 grid grid-cols-2 gap-2 sm:gap-4 text-[10px] sm:text-xs">
                  <div>
                    <span className="text-slate-400 block text-[9px] sm:text-[11px] uppercase tracking-wider">Peak Rating</span>
                    <span className="text-xs sm:text-sm font-bold text-white font-mono mt-0.5 block">{p.maxRating}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] sm:text-[11px] uppercase tracking-wider">Solved</span>
                    <span className="text-xs sm:text-sm font-bold text-white font-mono mt-0.5 block">{p.solved}</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 sm:mt-6 pt-2 sm:pt-4 flex items-center text-[10px] sm:text-xs font-bold text-slate-400 group-hover:text-indigo-400 transition-colors">
                <span>View profile</span>
                <ArrowUpRight size={13} className="ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
