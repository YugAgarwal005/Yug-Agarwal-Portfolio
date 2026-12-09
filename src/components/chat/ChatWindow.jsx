import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import ReactMarkdown from "react-markdown";
import { Send, User, Trash2, X } from "lucide-react";
import Monogram from "@/src/components/Monogram";

const INITIAL_MESSAGE = {
  role: "assistant",
  content:
    "Hi! I'm Yug's AI assistant. Ask me about his background, competitive programming ratings, software projects, or technical skills.",
};

const SUGGESTIONS = [
  "What are your competitive programming achievements?",
  "Tell me about LeakLens, CFRater, and your tech stack.",
  "Are you open to internships?",
  "How can I get in touch with you?",
];

export default function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendMessage = async (messageText) => {
    const trimmed = messageText.trim();
    if (!trimmed || isLoading) return;

    const nextMessages = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      setMessages((prev) => [...prev, { role: "assistant", content: data.message }]);
    } catch (error) {
      const isQuotaError =
        error.message?.toLowerCase().includes("quota") ||
        error.message?.includes("429") ||
        error.message?.includes("503");
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: isQuotaError
            ? "**Temporarily Unavailable**: High request volume. Please try again in a few moments."
            : error.message || "Sorry, I encountered an error. Please try again later.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const clearChat = () => {
    setMessages([INITIAL_MESSAGE]);
  };

  return (
    <div className="flex flex-col h-full bg-[var(--surface)] text-[var(--text)]">
      {/* Header */}
      <div className="px-4 sm:px-5 py-3.5 flex justify-between items-center gap-3 shrink-0 bg-[var(--surface-2)] border-b border-[var(--border)]">
        <div className="flex items-center gap-3 min-w-0">
          <Monogram size={30} className="shrink-0" />
          <div className="min-w-0">
            <span className="font-editorial text-[15px] font-medium block leading-tight truncate text-[var(--text)]">
              Yug&apos;s Portfolio Assistant
            </span>
            <span className="text-[11px] font-semibold flex items-center gap-1.5 mt-0.5 text-[var(--accent-2)]">
              <span
                className="size-1.5 rounded-full shrink-0 bg-[var(--accent-2)]"
                aria-hidden="true"
              />
              <span>Online</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={clearChat}
            className="p-1.5 rounded-lg cursor-pointer transition-colors text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--surface)]"
            title="Clear chat history"
            aria-label="Clear chat history"
          >
            <Trash2 size={15} />
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg cursor-pointer transition-colors text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--surface)]"
              title="Close chat"
              aria-label="Close chat panel"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Messages Scroll View — data-lenis-prevent ensures native scrolling works inside chat */}
      <div
        ref={scrollRef}
        data-lenis-prevent
        className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 overscroll-contain"
      >
        {messages.map((message, i) => {
          const isUser = message.role === "user";
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex items-start gap-2.5 ${isUser ? "flex-row-reverse" : "flex-row"}`}
            >
              <div
                className={`size-7 rounded-lg shrink-0 flex items-center justify-center border ${
                  isUser
                    ? "bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)]"
                    : "bg-[var(--surface-2)] border-[var(--border)]"
                }`}
              >
                {isUser ? <User size={14} /> : <Monogram size={22} framed={false} />}
              </div>

              <div
                className={`max-w-[85%] rounded-xl px-3.5 py-3 text-xs sm:text-sm leading-relaxed border text-[var(--text)] ${
                  isUser
                    ? "bg-[rgba(240,180,76,0.14)] border-[var(--accent-border)]"
                    : "bg-[var(--surface-2)] border-[var(--border)]"
                }`}
              >
                <div className="markdown-body max-w-none space-y-1.5 [&_a]:text-[var(--accent)] [&_a]:underline [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-4 [&_ol]:list-decimal [&_ol]:pl-4">
                  <ReactMarkdown>{message.content}</ReactMarkdown>
                </div>
              </div>
            </motion.div>
          );
        })}

        {isLoading && (
          <div className="flex items-start gap-2.5">
            <div className="size-7 rounded-lg flex items-center justify-center shrink-0 bg-[var(--surface-2)] border border-[var(--border)]">
              <Monogram size={22} framed={false} />
            </div>
            <div className="px-3.5 py-3 rounded-xl flex gap-1.5 items-center bg-[var(--surface-2)] border border-[var(--border)]">
              <div className="size-1.5 rounded-full animate-bounce bg-[var(--accent)]" />
              <div className="size-1.5 rounded-full animate-bounce [animation-delay:-0.15s] bg-[var(--accent)]" />
              <div className="size-1.5 rounded-full animate-bounce [animation-delay:-0.3s] bg-[var(--accent)]" />
            </div>
          </div>
        )}
      </div>

      {/* Footer / Suggestions & Input */}
      <div className="p-3 sm:p-4 space-y-3 shrink-0 bg-[var(--surface-2)] border-t border-[var(--border)]">
        <div
          data-lenis-prevent
          className="flex gap-2 overflow-x-auto pb-1 no-scrollbar"
        >
          {SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => sendMessage(suggestion)}
              disabled={isLoading}
              className="text-[11px] font-semibold px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap cursor-pointer shrink-0 bg-[var(--surface)] text-[var(--muted)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--text)] disabled:opacity-50"
            >
              {suggestion}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about projects, ratings, or experience..."
            className="flex-1 rounded-lg h-10 px-3 text-xs sm:text-sm bg-[var(--surface)] text-[var(--text)] border border-[var(--border-strong)] focus:outline-none focus:border-[var(--accent)] placeholder:text-[var(--muted)] transition-colors"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="h-10 px-3.5 rounded-lg disabled:opacity-45 transition-colors flex items-center justify-center cursor-pointer bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[#0b0e11]"
            aria-label="Send message"
          >
            <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  );
}
