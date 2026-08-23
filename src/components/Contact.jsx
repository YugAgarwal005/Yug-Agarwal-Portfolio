import { useState } from "react";
import { motion } from "motion/react";
import { siteConfig } from "@/src/lib/site";
import { Mail, Copy, Check, ExternalLink, Github, Linkedin, Code2, Terminal, MessageSquare, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = siteConfig.links.email;

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="container mx-auto px-3 sm:px-4 py-12 sm:py-20 relative scroll-mt-24 sm:scroll-mt-28">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-5 sm:p-12 md:p-16 rounded-2xl sm:rounded-[2.5rem] bg-gradient-to-b from-slate-900/80 via-slate-900/50 to-slate-950/80 backdrop-blur-2xl border border-white/10 shadow-2xl relative overflow-hidden text-center space-y-6 sm:space-y-8"
        >
          {/* Ambient Glow */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

          {/* Heading & Subtitle */}
          <div className="space-y-3 sm:space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-emerald-400">
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Open for Internships & Roles</span>
            </div>
            <h2 className="text-2xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-heading text-white">
              Let's Build Something Exceptional
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-xs sm:text-base md:text-lg font-light leading-relaxed">
              I am actively looking for software engineering internship and full-time opportunities. Reach out directly or explore my code and competitive profiles.
            </p>
          </div>

          {/* Direct Email Display & Copy Box */}
          <div className="max-w-xl mx-auto relative z-10 pt-1 sm:pt-2">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 sm:p-4 rounded-2xl bg-slate-950/80 border border-white/10 shadow-xl backdrop-blur-xl">
              <div className="flex items-center gap-3 px-2 sm:px-3">
                <div className="p-2 sm:p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shrink-0">
                  <Mail size={18} />
                </div>
                <div className="text-left">
                  <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                    Direct Email
                  </div>
                  <div className="text-xs sm:text-base font-bold text-white tracking-tight select-all font-mono">
                    {email}
                  </div>
                </div>
              </div>

              <button
                onClick={handleCopy}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-indigo-600/25 active:scale-95 shrink-0 font-heading"
                title="Copy email to clipboard"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-emerald-300" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 2-Column Responsive Social / Profile Links Grid */}
          <div className="pt-6 sm:pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-wrap items-center justify-center gap-2 sm:gap-3 relative z-10">
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[11px] sm:text-xs font-semibold text-slate-300 hover:text-white border border-white/5 transition-all"
            >
              <Linkedin size={13} className="text-[#0A66C2] shrink-0" />
              <span>LinkedIn</span>
              <ArrowUpRight size={11} className="text-slate-400 shrink-0" />
            </a>

            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[11px] sm:text-xs font-semibold text-slate-300 hover:text-white border border-white/5 transition-all"
            >
              <Github size={13} className="shrink-0" />
              <span>GitHub</span>
              <ArrowUpRight size={11} className="text-slate-400 shrink-0" />
            </a>

            <a
              href={siteConfig.links.codeforces}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[11px] sm:text-xs font-semibold text-slate-300 hover:text-white border border-white/5 transition-all"
            >
              <Code2 size={13} className="text-blue-400 shrink-0" />
              <span>Codeforces</span>
              <ArrowUpRight size={11} className="text-slate-400 shrink-0" />
            </a>

            <a
              href={siteConfig.links.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[11px] sm:text-xs font-semibold text-slate-300 hover:text-white border border-white/5 transition-all"
            >
              <Terminal size={13} className="text-amber-400 shrink-0" />
              <span>LeetCode</span>
              <ArrowUpRight size={11} className="text-slate-400 shrink-0" />
            </a>

            <a
              href={siteConfig.links.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 text-[11px] sm:text-xs font-bold text-indigo-300 border border-indigo-500/20 transition-all"
            >
              <ExternalLink size={13} className="shrink-0" />
              <span>Resume PDF</span>
            </a>

            <Link
              to="/chat"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 text-[11px] sm:text-xs font-bold text-purple-300 border border-purple-500/20 transition-all col-span-2 sm:col-span-1"
            >
              <MessageSquare size={13} className="shrink-0" />
              <span>AI Assistant</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
