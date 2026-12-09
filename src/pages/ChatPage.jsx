import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft, MessageSquareCode } from "lucide-react";
import { usePortfolio } from "@/src/context/PortfolioContext";
import ChatWindow from "@/src/components/chat/ChatWindow";

export default function ChatPage() {
  const { prefersReducedMotion } = usePortfolio();

  return (
    <div className="relative pt-24 sm:pt-28 pb-12 sm:pb-16 min-h-[calc(100vh-140px)]">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        {/* Top Back Button */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { x: -8, opacity: 0 }}
          animate={prefersReducedMotion ? undefined : { x: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
          >
            <ArrowLeft size={14} />
            <span>Back to Portfolio</span>
          </Link>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? undefined : { y: 14, opacity: 0 }}
          animate={prefersReducedMotion ? undefined : { y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-8"
        >
          <div className="space-y-2.5 text-center max-w-xl mx-auto">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full eyebrow-label"
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--accent)",
              }}
            >
              <MessageSquareCode size={13} />
              <span>Interactive Portfolio Assistant</span>
            </div>
            <h1
              className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight"
              style={{ color: "var(--text)" }}
            >
              Ask About My <em>Experience</em>
            </h1>
            <p
              className="text-sm sm:text-base leading-relaxed"
              style={{ color: "var(--muted)" }}
            >
              Ask any questions about my projects, technical architecture, competitive programming standings, or engineering background.
            </p>
          </div>

          <div
            className="h-[600px] sm:h-[660px] rounded-2xl overflow-hidden"
            style={{
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border-strong)",
              boxShadow: "0 20px 56px -18px rgba(0, 0, 0, 0.72)",
            }}
          >
            <ChatWindow />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
