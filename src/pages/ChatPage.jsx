import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles } from "lucide-react";
import ChatWindow from "@/src/components/chat/ChatWindow";

export default function ChatPage() {
  return (
    <div className="py-8 sm:py-12 bg-white min-h-[calc(100vh-140px)]">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        {/* Top Navigation Row: Back Button */}
        <motion.div
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-gray-50 text-gray-700 hover:text-gray-900 border border-gray-200 transition-colors text-xs font-semibold shadow-xs"
          >
            <ArrowLeft size={14} />
            <span>Back to Portfolio</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-8"
        >
          <div className="space-y-2 text-center max-w-xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-700">
              <Sparkles size={13} />
              <span>Interactive AI Assistant</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
              Ask About My Experience
            </h1>
            <p className="text-sm sm:text-base text-gray-600 font-normal leading-relaxed">
              Ask any questions about my technical skills, software architecture decisions, competitive programming record, or background.
            </p>
          </div>
          
          <div className="h-[600px] sm:h-[680px] rounded-xl bg-white border border-gray-200 shadow-sm overflow-hidden">
            <ChatWindow />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
