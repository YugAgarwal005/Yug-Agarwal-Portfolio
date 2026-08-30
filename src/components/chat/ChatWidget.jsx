import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X } from "lucide-react";
import ChatWindow from "./ChatWindow";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#chat") {
        setIsOpen(true);
      }
    };

    // Check on mount
    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 right-0 w-[92vw] sm:w-[420px] h-[550px] bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden"
          >
            <ChatWindow />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="size-12 rounded-full shadow-md bg-blue-600 hover:bg-blue-700 text-white transition-colors flex items-center justify-center cursor-pointer active:scale-95"
        aria-label={isOpen ? "Close AI Assistant chat" : "Open AI Assistant chat"}
      >
        {isOpen ? (
          <X size={20} />
        ) : (
          <MessageSquare size={20} />
        )}
      </button>
    </div>
  );
}
