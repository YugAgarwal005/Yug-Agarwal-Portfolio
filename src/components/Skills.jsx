import { motion } from "motion/react";
import { siteConfig } from "@/src/lib/site";
import { Code, Layout, Server, Database, Wrench, Layers } from "lucide-react";

export default function Skills() {
  const { skillCategories } = siteConfig;

  const getCategoryIcon = (name) => {
    switch (name) {
      case "Languages":
        return <Code size={18} className="text-blue-600" />;
      case "Frontend":
        return <Layout size={18} className="text-blue-600" />;
      case "Backend & APIs":
        return <Server size={18} className="text-blue-600" />;
      case "Databases":
        return <Database size={18} className="text-blue-600" />;
      case "Tools & Platforms":
        return <Wrench size={18} className="text-blue-600" />;
      default:
        return <Layers size={18} className="text-blue-600" />;
    }
  };

  return (
    <section id="skills" className="py-12 sm:py-16 relative scroll-mt-20">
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
              <Layers size={13} />
              <span>Technical Stack</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
              Core Competencies & Tools
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl font-normal leading-relaxed">
              Practical full-stack development and computer science foundation, focused on clean architecture, performance, and maintainability.
            </p>
          </motion.div>

          {/* 2-Column Responsive Categories Grid on Mobile, 3 on Desktop */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {skillCategories.map((cat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`p-4 sm:p-6 rounded-xl bg-white border border-gray-200 hover:border-gray-300 hover:shadow-xs transition-all duration-200 flex flex-col justify-between ${
                  idx === 4 ? "col-span-2 md:col-span-1" : "col-span-1"
                }`}
              >
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-100 shrink-0">
                      {getCategoryIcon(cat.name)}
                    </div>
                    <h3 className="text-xs sm:text-base font-bold text-gray-900 tracking-tight truncate">
                      {cat.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cat.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded-md bg-gray-100 text-[11px] sm:text-xs font-medium text-gray-700 border border-gray-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
