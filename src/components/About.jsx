import { motion } from "motion/react";
import { GraduationCap, Terminal, Server, Users } from "lucide-react";

export default function About() {
  const pillars = [
    {
      icon: <Terminal size={18} className="text-blue-600" />,
      title: "Algorithmic Precision",
      desc: "1,500+ problems solved across Codeforces, CodeChef, and LeetCode with top percentile ratings."
    },
    {
      icon: <Server size={18} className="text-blue-600" />,
      title: "Full-Stack Engineering",
      desc: "Architecting responsive, secure web platforms with React, Node.js, Express, MongoDB, and modern auth."
    },
    {
      icon: <Users size={18} className="text-blue-600" />,
      title: "Mentorship & Leadership",
      desc: "CP Lead at Tech Society, organizing collegiate contests and mentoring peers in data structures and logic."
    }
  ];

  return (
    <section id="about" className="py-12 sm:py-16 relative scroll-mt-20">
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
              <GraduationCap size={13} />
              <span>Background & Philosophy</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
              About Me
            </h2>
          </motion.div>

          {/* Narrative & Pillars Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Narrative Column (7 cols) */}
            <motion.div 
              className="lg:col-span-7"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div className="p-5 sm:p-7 rounded-xl bg-white border border-gray-200 space-y-4 text-gray-700 leading-relaxed text-sm sm:text-base font-normal">
                <p>
                  I am a <strong className="text-gray-900 font-semibold">pre-final year Information Technology undergraduate</strong> at <strong className="text-gray-900 font-semibold">IIIT Bhubaneswar</strong>, focused on building scalable software and strengthening my computer science fundamentals through hands-on development, competitive programming, and continuous exploration of modern technologies.
                </p>
                
                <p>
                  Through active participation in global competitive programming rounds, I have solved <strong className="text-gray-900 font-semibold">over 1,500 problems</strong> and achieved <strong className="text-blue-600 font-semibold">Codeforces Specialist (1554)</strong> and <strong className="text-blue-600 font-semibold">CodeChef 4-Star (1812)</strong> ratings, developing strong algorithmic thinking, logical reasoning, and problem-solving skills. I enjoy tackling challenging problems and applying these skills to real-world software development.
                </p>

                <p>
                  When building applications like <strong className="text-gray-900 font-semibold">CodeByte</strong> and <strong className="text-gray-900 font-semibold">Inventory Management System</strong>, I emphasize modular component design, clean RESTful APIs, type safety, efficient database architecture, maintainable code, and seamless user experiences. I am particularly interested in building reliable full-stack applications, learning emerging technologies, and continuously improving my engineering practices through hands-on projects.
                </p>
              </div>
            </motion.div>

            {/* Pillars Column (5 cols) */}
            <motion.div 
              className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              {pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-4 sm:p-5 rounded-xl bg-white border border-gray-200 hover:border-gray-300 transition-colors space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-100 shrink-0">
                      {pillar.icon}
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-gray-900">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 font-normal leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
