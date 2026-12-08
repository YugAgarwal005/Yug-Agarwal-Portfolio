import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import ReactMarkdown from "react-markdown";
import { Send, User, Bot, Trash2 } from "lucide-react";

export default function ChatWindow() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I'm Yug's AI assistant. Ask me about his background, competitive programming ratings, software projects, or technical skills." }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e, customInput) => {
    if (e) e.preventDefault();
    const messageToSend = customInput || input.trim();
    if (!messageToSend || isLoading) return;

    if (!customInput) {
      setMessages(prev => [...prev, { role: "user", content: messageToSend }]);
      setInput("");
    }
    setIsLoading(true);

    try {
      const currentMessages = customInput ? messages : [...messages, { role: "user", content: messageToSend }];
      
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: currentMessages }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Failed to get response");
      }
      
      setMessages(prev => [...prev, { role: "assistant", content: data.message }]);
    } catch (error) {
      const isQuotaError = error.message?.toLowerCase().includes("quota") || error.message?.includes("429") || error.message?.includes("503");
      setMessages(prev => [...prev, { 
        role: "assistant", 
        content: isQuotaError 
          ? "⚠️ **Temporarily Unavailable**: High request volume. Please try again in a few moments." 
          : (error.message || "Sorry, I encountered an error. Please try again later.")
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([{ role: "assistant", content: "Hi! I'm Yug's AI assistant. Ask me about his background, competitive programming ratings, software projects, or technical skills." }]);
  };

  const suggestions = [
    "What are your competitive programming achievements?",
    "Tell me about LeakLens, CFRater, and your tech stack.",
    "Are you open to internships?",
    "How can I get in touch with you?",
  ];

  return (
    <div className="flex flex-col h-full bg-white text-gray-900">
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-gray-200 flex justify-between items-center bg-gray-50/70">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xs font-bold font-mono">
            YA
          </div>
          <div>
            <span className="text-sm font-bold text-gray-900 block leading-tight">Yug's Portfolio Assistant</span>
            <span className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Online
            </span>
          </div>
        </div>
        <button 
          onClick={clearChat}
          className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
          title="Clear chat history"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Messages Scroll View */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4" ref={scrollRef}>
        {messages.map((message, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-start gap-2.5 ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}
          >
            <div className={`size-7 rounded-md shrink-0 flex items-center justify-center text-xs font-semibold ${
              message.role === "user" ? "bg-gray-800 text-white" : "bg-blue-50 text-blue-600 border border-blue-100"
            }`}>
              {message.role === "user" ? <User size={14} /> : <Bot size={14} />}
            </div>
            
            <div className={`max-w-[85%] rounded-lg p-3.5 text-xs sm:text-sm leading-relaxed ${
              message.role === "user" 
                ? "bg-blue-600 text-white" 
                : "bg-gray-50 text-gray-800 border border-gray-200"
            }`}>
              <div className="markdown-body prose prose-sm max-w-none text-inherit prose-p:my-1 prose-headings:my-1 prose-ul:my-1">
                <ReactMarkdown>{message.content}</ReactMarkdown>
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex items-start gap-2.5">
            <div className="size-7 rounded-md bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0">
              <Bot size={14} />
            </div>
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 flex gap-1.5 items-center">
              <div className="size-1.5 rounded-full bg-blue-600 animate-bounce" />
              <div className="size-1.5 rounded-full bg-blue-600 animate-bounce [animation-delay:-0.15s]" />
              <div className="size-1.5 rounded-full bg-blue-600 animate-bounce [animation-delay:-0.3s]" />
            </div>
          </div>
        )}
      </div>

      {/* Footer / Input */}
      <div className="p-3 sm:p-4 border-t border-gray-200 bg-gray-50/50 space-y-3">
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => {
                setMessages(prev => [...prev, { role: "user", content: suggestion }]);
                handleSubmit(undefined, suggestion);
              }}
              disabled={isLoading}
              className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white border border-gray-200 hover:border-blue-400 hover:text-blue-600 text-gray-600 transition-colors whitespace-nowrap cursor-pointer shadow-2xs shrink-0"
            >
              {suggestion}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question about projects, skills, or achievements..."
            className="flex-1 rounded-lg h-10 px-3 text-xs sm:text-sm border border-gray-300 bg-white text-gray-900 focus:outline-none focus:border-blue-600 shadow-2xs"
            disabled={isLoading}
          />
          <button 
            type="submit" 
            disabled={isLoading || !input.trim()}
            className="h-10 px-3.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center justify-center cursor-pointer shadow-xs"
          >
            <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  );
}
