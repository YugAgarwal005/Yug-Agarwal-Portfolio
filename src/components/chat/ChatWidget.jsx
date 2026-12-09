import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { usePortfolio } from "@/src/context/PortfolioContext";
import Monogram from "@/src/components/Monogram";
import ChatWindow from "./ChatWindow";

export default function ChatWidget() {
  const location = useLocation();
  const { chatOpen, toggleChat, closeChat, prefersReducedMotion } = usePortfolio();

  // Do not overlap the dedicated full-page /chat view
  if (location.pathname === "/chat") return null;

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 right-0 w-[calc(100vw-2.5rem)] sm:w-[420px] h-[540px] max-h-[calc(100dvh-7rem)] rounded-2xl overflow-hidden bg-[var(--surface)] border border-[var(--border-strong)]"
            style={{
              boxShadow: "0 24px 64px -16px rgba(0, 0, 0, 0.8)",
            }}
          >
            <ChatWindow onClose={closeChat} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bottom-Right Monogram Trigger (sits above navbar & progress rail) */}
      <button
        type="button"
        onClick={toggleChat}
        className="size-13 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:scale-95 bg-[var(--surface)] border border-[var(--accent-border)] hover:border-[var(--accent)] text-[var(--accent)]"
        style={{
          boxShadow: "0 14px 32px -8px rgba(0, 0, 0, 0.75)",
        }}
        aria-label={chatOpen ? "Close AI Assistant chat" : "Open AI Assistant chat"}
        aria-expanded={chatOpen}
      >
        {chatOpen ? (
          <X size={20} className="text-[var(--accent)]" />
        ) : (
          <Monogram size={30} framed={false} />
        )}
      </button>
    </div>
  );
}
