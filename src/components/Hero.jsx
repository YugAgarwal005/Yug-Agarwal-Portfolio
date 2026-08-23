import { useState } from "react";
import { motion } from "motion/react";
import { siteConfig } from "@/src/lib/site";
import { ArrowRight, Github, Linkedin, Mail, ExternalLink, Code2, Trophy, Check } from "lucide-react";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.links.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };
  return (
    <section className="relative pt-6 sm:pt-12 md:pt-20 pb-12 sm:pb-20 overflow-hidden">
      <div className="container mx-auto px-3 sm:px-4 relative">
        <div className="flex flex-col items-center text-center gap-6 sm:gap-8 max-w-4xl mx-auto">
          
          {/* Status Badge */}
          <motion.div
            initial={{ y: -15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-wide uppercase text-indigo-300 shadow-sm"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <span className="truncate">Pre-Final Year @ IIIT Bhubaneswar • Open for Roles</span>
          </motion.div>
          
          {/* Main Title and Identity */}
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-2 sm:gap-3"
          >
            <h1 className="text-4xl sm:text-7xl md:text-8xl font-black tracking-tight leading-[0.95] font-heading text-white">
              Yug Agarwal
            </h1>
            
            <h2 className="text-base sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent mt-1">
              Software Developer & Competitive Programmer
            </h2>

            <p className="text-xs sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto font-light leading-relaxed mt-2 sm:mt-4">
              Building high-performance full-stack applications with clean architecture and solving complex algorithmic challenges with <span className="font-semibold text-white">1,500+ verified solutions</span> across global platforms.
            </p>
          </motion.div>
          
          {/* Action CTAs */}
          <motion.div 
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 mt-1 sm:mt-2"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            <a 
              href="#projects" 
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 h-10 sm:h-13 px-5 sm:px-8 rounded-full text-xs sm:text-base font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-600/25 transition-all hover:scale-105 active:scale-95 font-heading"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a 
              href={siteConfig.links.resume} 
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 h-10 sm:h-13 px-4 sm:px-7 rounded-full text-xs sm:text-base font-bold bg-white text-slate-950 hover:bg-slate-200 transition-all hover:scale-105 active:scale-95 shadow-xl font-heading"
            >
              <span>View Resume</span>
              <ExternalLink size={13} />
            </a>
            
            <div className="flex items-center gap-1.5 sm:gap-2 pl-1">
              <a 
                href={siteConfig.links.github} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center rounded-full size-9 sm:size-12 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all hover:scale-110 active:scale-95 shadow-md"
                title="GitHub Profile"
              >
                <Github size={16} className="sm:size-5" />
              </a>

              <a 
                href={siteConfig.links.linkedin} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center rounded-full size-9 sm:size-12 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all hover:scale-110 active:scale-95 shadow-md"
                title="LinkedIn Profile"
              >
                <Linkedin size={16} className="sm:size-5" />
              </a>

              <button 
                onClick={handleCopyEmail}
                className="flex items-center justify-center rounded-full size-9 sm:size-12 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all hover:scale-110 active:scale-95 shadow-md relative group cursor-pointer"
                title="Copy Email Address (imyug2005@gmail.com)"
                aria-label="Copy Email"
              >
                {copied ? <Check size={16} className="text-emerald-400" /> : <Mail size={16} />}
                {copied && (
                  <span className="absolute -bottom-8 px-2 py-0.5 rounded-md bg-slate-900 border border-white/10 text-[9px] font-bold text-emerald-400 whitespace-nowrap shadow-lg">
                    Copied!
                  </span>
                )}
              </button>
            </div>
          </motion.div>
          
          {/* Fast Metric Quick-Cards: 2 Columns on Mobile */}
          <motion.div 
            className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4 mt-4 sm:mt-8 w-full max-w-3xl"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.7 }}
          >
            <a 
              href={siteConfig.links.codeforces} 
              target="_blank" 
              rel="noreferrer" 
              className="flex flex-col items-center p-3.5 sm:p-5 rounded-2xl bg-slate-900/50 backdrop-blur-xl border border-white/5 hover:border-blue-500/40 hover:bg-slate-900/70 transition-all duration-300 shadow-lg group col-span-1"
            >
              <span className="text-lg sm:text-2xl md:text-3xl font-extrabold text-blue-400 font-heading group-hover:scale-105 transition-transform">Specialist</span>
              <span className="text-[9px] sm:text-[11px] text-slate-400 uppercase tracking-wider font-bold mt-1 text-center">Codeforces • 1554</span>
            </a>
            
            <a 
              href={siteConfig.links.codechef} 
              target="_blank" 
              rel="noreferrer" 
              className="flex flex-col items-center p-3.5 sm:p-5 rounded-2xl bg-slate-900/50 backdrop-blur-xl border border-white/5 hover:border-purple-500/40 hover:bg-slate-900/70 transition-all duration-300 shadow-lg group col-span-1"
            >
              <span className="text-lg sm:text-2xl md:text-3xl font-extrabold text-purple-400 font-heading group-hover:scale-105 transition-transform">4-Star ★</span>
              <span className="text-[9px] sm:text-[11px] text-slate-400 uppercase tracking-wider font-bold mt-1 text-center">CodeChef • 1812</span>
            </a>
            
            <a 
              href="#cp" 
              className="flex flex-col items-center p-3.5 sm:p-5 rounded-2xl bg-slate-900/50 backdrop-blur-xl border border-white/5 hover:border-emerald-500/40 hover:bg-slate-900/70 transition-all duration-300 shadow-lg group col-span-2 sm:col-span-1"
            >
              <span className="text-lg sm:text-2xl md:text-3xl font-extrabold text-emerald-400 font-heading group-hover:scale-105 transition-transform">{siteConfig.stats.solved}</span>
              <span className="text-[9px] sm:text-[11px] text-slate-400 uppercase tracking-wider font-bold mt-1 text-center">Problems Solved</span>
            </a>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

