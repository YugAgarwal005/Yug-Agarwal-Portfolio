import { motion } from "motion/react";
import { siteConfig } from "@/src/lib/site";
import { Code2, Trophy, Terminal, Flame, ExternalLink, ArrowUpRight } from "lucide-react";

export default function CompetitiveProgramming() {
  const { cpStats } = siteConfig;

  const platforms = [
    {
      name: cpStats.codeforces.title,
      rank: cpStats.codeforces.rank,
      maxRating: cpStats.codeforces.maxRating,
      solved: cpStats.codeforces.solved,
      url: cpStats.codeforces.url,
      icon: <Code2 size={20} />,
      badge: "Specialist",
      badgeClass: "bg-blue-50 text-blue-700 border-blue-200"
    },
    {
      name: cpStats.codechef.title,
      rank: cpStats.codechef.rank,
      maxRating: cpStats.codechef.maxRating,
      solved: cpStats.codechef.solved,
      url: cpStats.codechef.url,
      icon: <Flame size={20} />,
      badge: "4-Star Coder",
      badgeClass: "bg-purple-50 text-purple-700 border-purple-200"
    },
    {
      name: cpStats.leetcode.title,
      rank: "Max Rating 1840",
      maxRating: cpStats.leetcode.maxRating,
      solved: cpStats.leetcode.solved,
      url: cpStats.leetcode.url,
      icon: <Terminal size={20} />,
      badge: "500+ Solved",
      badgeClass: "bg-amber-50 text-amber-700 border-amber-200"
    }
  ];

  return (
    <section id="cp" className="py-12 sm:py-16 relative scroll-mt-20">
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
                <Trophy size={13} />
                <span>Algorithmic Rigor</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
                Competitive Programming
              </h2>
              <p className="text-sm sm:text-base text-gray-600 max-w-2xl font-normal leading-relaxed">
                Demonstrated mastery over data structures, dynamic programming, graph algorithms, and low-latency problem solving across leading global coding platforms.
              </p>
            </div>
            
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={siteConfig.links.codolio}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white hover:bg-gray-50 text-gray-700 hover:text-gray-900 border border-gray-200 transition-colors shadow-xs"
              >
                <span>View Codolio Profile</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </motion.div>

          {/* Platform Cards Grid: 2 Columns on Mobile, 3 Columns on Desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {platforms.map((p, idx) => (
              <motion.a
                key={idx}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`group flex flex-col justify-between p-4 sm:p-6 rounded-xl bg-white border border-gray-200 hover:border-gray-300 hover:shadow-xs transition-all duration-200 ${
                  idx === 2 ? "col-span-2 lg:col-span-1" : "col-span-1"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-1">
                    <div className="p-2 sm:p-2.5 rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
                      {p.icon}
                    </div>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-semibold border ${p.badgeClass}`}>
                      {p.badge}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight group-hover:text-blue-600 transition-colors flex items-center justify-between">
                      <span>{p.name}</span>
                      <ExternalLink size={13} className="text-gray-400 group-hover:text-blue-600 transition-colors shrink-0" />
                    </h3>
                    <div className="text-xs sm:text-sm font-medium text-gray-600 truncate">{p.rank}</div>
                  </div>

                  <div className="pt-3 border-t border-gray-100 grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 sm:p-2.5 rounded-lg bg-gray-50 border border-gray-100">
                      <span className="text-gray-500 block text-[10px] uppercase font-medium">Peak Rating</span>
                      <span className="text-xs sm:text-sm font-bold text-gray-900 font-mono mt-0.5 block">{p.maxRating}</span>
                    </div>
                    <div className="p-2 sm:p-2.5 rounded-lg bg-gray-50 border border-gray-100">
                      <span className="text-gray-500 block text-[10px] uppercase font-medium">Solved</span>
                      <span className="text-xs sm:text-sm font-bold text-gray-900 font-mono mt-0.5 block">{p.solved}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center text-xs font-medium text-blue-600 group-hover:text-blue-700 transition-colors">
                  <span>View profile</span>
                  <ArrowUpRight size={13} className="ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
