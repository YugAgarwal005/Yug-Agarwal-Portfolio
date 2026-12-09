import { motion } from "motion/react";
import { Mail, ExternalLink, Github, Linkedin, Code2, Terminal, MessageSquareCode, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/src/lib/site";
import { usePortfolio } from "@/src/context/PortfolioContext";

export default function Contact() {
  const email = siteConfig.links.email;
  const gmailUrl = siteConfig.links.gmailCompose;
  const { openChat, openContact, prefersReducedMotion } = usePortfolio();

  return (
    <section
      id="contact"
      className="relative py-14 sm:py-20"
      aria-labelledby="contact-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative p-6 sm:p-10 md:p-12 rounded-2xl text-center space-y-7 overflow-hidden"
          style={{
            backgroundColor: "var(--surface)",
            border: "1px solid var(--border)",
          }}
        >
          {/* Subtle gold hairline top edge */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[1.5px]"
            style={{ backgroundColor: "rgba(240, 180, 76, 0.45)" }}
          />

          {/* Status & Heading */}
          <div className="space-y-3">
            <div className="eyebrow-label" style={{ color: "var(--accent)" }}>
              08 — Contact
            </div>

            <div
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: "var(--surface-2)",
                border: "1px solid var(--border)",
                color: "var(--text)",
              }}
            >
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: "var(--accent-2)" }}
                aria-hidden="true"
              />
              <span>Open for Internships &amp; Full-Time Roles</span>
            </div>

            <h2
              id="contact-heading"
              className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight"
              style={{ color: "var(--text)" }}
            >
              Let&apos;s Build Something <em>Exceptional</em>
            </h2>

            <p
              className="text-sm sm:text-base max-w-xl mx-auto leading-relaxed"
              style={{ color: "var(--muted)" }}
            >
              I am actively looking for software engineering internship and full-time opportunities. Send a message directly, email me on Gmail, or explore my code and competitive profiles.
            </p>
          </div>

          {/* Direct Email & Get in Touch Box */}
          <div className="max-w-xl mx-auto">
            <div
              className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl"
              style={{
                backgroundColor: "var(--surface-2)",
                border: "1px solid var(--border)",
              }}
            >
              <div className="flex items-center gap-3 px-1">
                <div
                  className="p-2.5 rounded-lg shrink-0"
                  style={{
                    backgroundColor: "var(--surface)",
                    color: "var(--accent)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <Mail size={17} />
                </div>
                <div className="text-left">
                  <div className="eyebrow-label" style={{ fontSize: "10px" }}>
                    Direct Email
                  </div>
                  <div
                    className="text-sm font-semibold select-all"
                    style={{ color: "var(--text)" }}
                  >
                    {email}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={(e) => openContact(e)}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg font-semibold text-xs cursor-pointer transition-colors shrink-0 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[#0b0e11]"
                >
                  <span>Get in touch</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>

                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg font-semibold text-xs transition-colors shrink-0 bg-[var(--surface)] text-[var(--text)] border border-[var(--border-strong)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                >
                  <span>Email me</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Profile Links & Resume Row */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-wrap items-center justify-center gap-2.5 border-t border-[var(--border)]">
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--border)] hover:border-[var(--accent-border)] hover:text-[var(--text)]"
            >
              <Linkedin size={13} className="text-[var(--accent)]" />
              <span>LinkedIn</span>
              <ArrowUpRight size={11} />
            </a>

            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--border)] hover:border-[var(--accent-border)] hover:text-[var(--text)]"
            >
              <Github size={13} className="text-[var(--accent)]" />
              <span>GitHub</span>
              <ArrowUpRight size={11} />
            </a>

            <a
              href={siteConfig.links.codeforces}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--border)] hover:border-[var(--accent-border)] hover:text-[var(--text)]"
            >
              <Code2 size={13} className="text-[var(--accent)]" />
              <span>Codeforces</span>
              <ArrowUpRight size={11} />
            </a>

            <a
              href={siteConfig.links.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--border)] hover:border-[var(--accent-border)] hover:text-[var(--text)]"
            >
              <Terminal size={13} className="text-[var(--accent)]" />
              <span>LeetCode</span>
              <ArrowUpRight size={11} />
            </a>

            <a
              href={siteConfig.links.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] hover:border-[var(--accent)]"
            >
              <ExternalLink size={13} />
              <span>Resume PDF</span>
            </a>

            <button
              type="button"
              onClick={openChat}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors bg-[var(--surface-2)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] col-span-2 sm:col-span-1"
            >
              <MessageSquareCode size={13} className="text-[var(--accent)]" />
              <span>AI Assistant</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
