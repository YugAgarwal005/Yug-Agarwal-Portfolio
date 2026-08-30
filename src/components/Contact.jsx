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
    <section id="contact" className="py-12 sm:py-16 relative scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="p-6 sm:p-10 md:p-12 rounded-2xl bg-white border border-gray-200 shadow-xs text-center space-y-6 sm:space-y-8"
        >
          {/* Status & Heading */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-700">
              <span className="size-2 rounded-full bg-emerald-500" />
              <span>Open for Internships & Roles</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-gray-900">
              Let's Build Something Exceptional
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-xl mx-auto font-normal leading-relaxed">
              I am actively looking for software engineering internship and full-time opportunities. Reach out directly or explore my code and competitive profiles.
            </p>
          </div>

          {/* Direct Email Box */}
          <div className="max-w-xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 sm:p-4 rounded-xl bg-gray-50 border border-gray-200">
              <div className="flex items-center gap-3 px-2">
                <div className="p-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-100 shrink-0">
                  <Mail size={18} />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 font-mono">
                    Direct Email
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-gray-900 tracking-tight font-mono select-all">
                    {email}
                  </div>
                </div>
              </div>

              <button
                onClick={handleCopy}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors shadow-xs shrink-0 cursor-pointer"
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

          {/* Social / Profile Links Grid */}
          <div className="pt-6 border-t border-gray-100 grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-wrap items-center justify-center gap-2.5">
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-gray-50 text-xs font-medium text-gray-700 hover:text-gray-900 border border-gray-200 transition-colors"
            >
              <Linkedin size={13} className="text-[#0A66C2] shrink-0" />
              <span>LinkedIn</span>
              <ArrowUpRight size={11} className="text-gray-400 shrink-0" />
            </a>

            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-gray-50 text-xs font-medium text-gray-700 hover:text-gray-900 border border-gray-200 transition-colors"
            >
              <Github size={13} className="shrink-0" />
              <span>GitHub</span>
              <ArrowUpRight size={11} className="text-gray-400 shrink-0" />
            </a>

            <a
              href={siteConfig.links.codeforces}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-gray-50 text-xs font-medium text-gray-700 hover:text-gray-900 border border-gray-200 transition-colors"
            >
              <Code2 size={13} className="text-blue-600 shrink-0" />
              <span>Codeforces</span>
              <ArrowUpRight size={11} className="text-gray-400 shrink-0" />
            </a>

            <a
              href={siteConfig.links.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-gray-50 text-xs font-medium text-gray-700 hover:text-gray-900 border border-gray-200 transition-colors"
            >
              <Terminal size={13} className="text-amber-600 shrink-0" />
              <span>LeetCode</span>
              <ArrowUpRight size={11} className="text-gray-400 shrink-0" />
            </a>

            <a
              href={siteConfig.links.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-xs font-semibold text-blue-700 border border-blue-200 transition-colors"
            >
              <ExternalLink size={13} className="shrink-0" />
              <span>Resume PDF</span>
            </a>

            <Link
              to="/chat"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 text-xs font-medium text-gray-700 border border-gray-200 transition-colors col-span-2 sm:col-span-1"
            >
              <MessageSquare size={13} className="text-blue-600 shrink-0" />
              <span>AI Assistant</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
