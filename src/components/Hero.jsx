import { useState } from "react";
import { motion } from "motion/react";
import { siteConfig } from "@/src/lib/site";
import { ArrowRight, Github, Linkedin, Mail, ExternalLink, Check } from "lucide-react";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.links.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="pt-8 sm:pt-16 pb-12 sm:pb-16">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto">
          
          {/* Status Badge */}
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full text-xs font-medium text-blue-700"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="truncate">Pre-Final Year @ IIIT Bhubaneswar • Open for Roles</span>
          </motion.div>
          
          {/* Main Title & Subtitle */}
          <motion.div
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="space-y-3"
          >
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-gray-900 leading-tight">
              Yug Agarwal
            </h1>
            
            <h2 className="text-lg sm:text-2xl font-semibold text-blue-600">
              Software Developer & Competitive Programmer
            </h2>

            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto font-normal leading-relaxed pt-1">
              Building high-performance full-stack applications with clean architecture and solving complex algorithmic challenges with <span className="font-semibold text-gray-900">1,500+ verified solutions</span> across global platforms.
            </p>
          </motion.div>
          
          {/* Action CTAs */}
          <motion.div 
            className="flex flex-wrap items-center justify-center gap-3 pt-2"
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <a 
              href="#projects" 
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a 
              href={siteConfig.links.resume} 
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-lg text-sm font-semibold bg-white text-gray-800 hover:bg-gray-50 border border-gray-300 transition-colors shadow-xs"
            >
              <span>View Resume</span>
              <ExternalLink size={13} className="text-gray-500" />
            </a>
            
            <div className="flex items-center gap-2 pl-1">
              <a 
                href={siteConfig.links.github} 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center justify-center rounded-lg size-11 bg-white hover:bg-gray-50 border border-gray-200 text-gray-600 hover:text-gray-900 transition-colors shadow-xs"
                title="GitHub Profile"
              >
                <Github size={18} />
              </a>

              <a 
                href={siteConfig.links.linkedin} 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center justify-center rounded-lg size-11 bg-white hover:bg-gray-50 border border-gray-200 text-gray-600 hover:text-gray-900 transition-colors shadow-xs"
                title="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>

              <button 
                onClick={handleCopyEmail}
                className="flex items-center justify-center rounded-lg size-11 bg-white hover:bg-gray-50 border border-gray-200 text-gray-600 hover:text-gray-900 transition-colors shadow-xs relative cursor-pointer"
                title="Copy Email Address (imyug2005@gmail.com)"
                aria-label="Copy Email"
              >
                {copied ? <Check size={18} className="text-emerald-600" /> : <Mail size={18} />}
                {copied && (
                  <span className="absolute -bottom-8 px-2 py-0.5 rounded-md bg-gray-900 text-[10px] font-semibold text-white whitespace-nowrap shadow-sm">
                    Copied!
                  </span>
                )}
              </button>
            </div>
          </motion.div>
          
          {/* Quick Metrics Cards */}
          <motion.div 
            className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mt-6 w-full max-w-2xl"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.5 }}
          >
            <a 
              href={siteConfig.links.codeforces} 
              target="_blank" 
              rel="noreferrer" 
              className="flex flex-col items-center p-4 rounded-xl bg-white border border-gray-200 hover:border-blue-500/40 hover:bg-gray-50/50 transition-colors shadow-xs group col-span-1"
            >
              <span className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">Specialist</span>
              <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold mt-1">Codeforces • 1554</span>
            </a>
            
            <a 
              href={siteConfig.links.codechef} 
              target="_blank" 
              rel="noreferrer" 
              className="flex flex-col items-center p-4 rounded-xl bg-white border border-gray-200 hover:border-blue-500/40 hover:bg-gray-50/50 transition-colors shadow-xs group col-span-1"
            >
              <span className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">4-Star ★</span>
              <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold mt-1">CodeChef • 1812</span>
            </a>
            
            <a 
              href="#cp" 
              className="flex flex-col items-center p-4 rounded-xl bg-white border border-gray-200 hover:border-blue-500/40 hover:bg-gray-50/50 transition-colors shadow-xs group col-span-2 sm:col-span-1"
            >
              <span className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{siteConfig.stats.solved}</span>
              <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold mt-1">Problems Solved</span>
            </a>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
