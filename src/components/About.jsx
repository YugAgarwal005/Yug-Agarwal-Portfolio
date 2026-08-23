import { motion } from "motion/react";
import { siteConfig } from "@/src/lib/site";
import { GraduationCap, Code, Server, Users, Terminal } from "lucide-react";

export default function About() {
  const pillars = [
    {
      icon: <Terminal size={20} className="text-blue-400" />,
      title: "Algorithmic Precision",
      desc: "1,500+ problems solved across Codeforces, CodeChef, and LeetCode with top percentile ratings."
    },
    {
      icon: <Server size={20} className="text-indigo-400" />,
      title: "Full-Stack Engineering",
      desc: "Architecting responsive, secure web platforms with React, Node.js, Express, MongoDB, and modern auth."
    },
    {
      icon: <Users size={20} className="text-purple-400" />,
      title: "Mentorship & Leadership",
      desc: "CP Lead at Tech Society, organizing collegiate contests and mentoring peers in data structures and logic."
    }
  ];

  return (
    <section id="about" className="container mx-auto px-3 sm:px-4 py-12 sm:py-20 relative scroll-mt-24 sm:scroll-mt-28">
      <div className="flex flex-col gap-8 sm:gap-12">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-2 sm:space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-indigo-400">
            <GraduationCap size={13} />
            <span>Background & Philosophy</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading text-white">
            About Me
          </h2>
        </motion.div>

        {/* Narrative & Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
          {/* Narrative Column (7 cols) */}
          <motion.div 
            className="lg:col-span-7 space-y-4 sm:space-y-6 text-slate-300 leading-relaxed text-xs sm:text-base md:text-lg font-light"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-900/40 backdrop-blur-xl border border-white/5 space-y-3 sm:space-y-5">
              <p>
                I am a <strong className="text-white font-semibold">pre-final year Information Technology undergraduate</strong> at <strong className="text-white font-semibold">IIIT Bhubaneswar</strong>, focused on building scalable software and strengthening my computer science fundamentals through hands-on development, competitive programming, and continuous exploration of modern technologies.
              </p>
              
              <p>
                Through active participation in global competitive programming rounds, I have solved <strong className="text-white font-semibold">over 1,500 problems</strong> and achieved <strong className="text-indigo-400 font-semibold">Codeforces Specialist (1554)</strong> and <strong className="text-purple-400 font-semibold">CodeChef 4-Star (1812)</strong> ratings, developing strong algorithmic thinking, logical reasoning, and problem-solving skills. I enjoy tackling challenging problems and applying these skills to real-world software development.
              </p>

              <p>
                When building applications like <strong className="text-white font-semibold">CodeByte</strong> and <strong className="text-white font-semibold">Inventory Management System</strong>, I emphasize modular component design, clean RESTful APIs, type safety, efficient database architecture, maintainable code, and seamless user experiences. I am particularly interested in building reliable full-stack applications, learning emerging technologies, and continuously improving my engineering practices through hands-on projects.
              </p>
            </div>
          </motion.div>

          {/* Pillars Column (5 cols) */}
          <motion.div 
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 sm:gap-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-slate-900/40 backdrop-blur-xl border border-white/5 hover:border-white/10 transition-all space-y-1.5 sm:space-y-2"
              >
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-white/5 border border-white/10 shrink-0">
                    <div className="scale-85 sm:scale-100">{pillar.icon}</div>
                  </div>
                  <h3 className="text-xs sm:text-base font-bold text-white font-heading">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-[11px] sm:text-xs md:text-sm text-slate-400 font-light leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

