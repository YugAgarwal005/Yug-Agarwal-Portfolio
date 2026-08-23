import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles } from "lucide-react";
import ChatWindow from "@/src/components/chat/ChatWindow";

export default function ChatPage() {
  return (
    <div className="min-h-[calc(100vh-100px)] py-12 sm:py-16 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl relative z-10">
        {/* Top Navigation Row: Back Button */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 hover:border-indigo-500/40 transition-all text-xs font-bold uppercase tracking-wider font-heading active:scale-95 shadow-md"
          >
            <ArrowLeft size={15} />
            <span>Back to Portfolio</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-10 sm:gap-14"
        >
          <div className="space-y-4 text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-bold uppercase tracking-wider text-indigo-400">
              <Sparkles size={13} />
              <span>Interactive AI Agent</span>
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight font-heading text-white">
              Digital <span className="text-gradient">Double.</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-400 font-light leading-relaxed">
              Ask any questions about my technical skills, software architecture decisions, competitive programming record, or background.
            </p>
          </div>
          
          <div className="h-[650px] sm:h-[720px] rounded-[2.5rem] bg-slate-900/50 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-indigo-950/40 overflow-hidden relative group">
            <ChatWindow dark />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

