import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { siteConfig } from "@/src/lib/site";
import { Menu, X, ExternalLink, Sparkles, FolderGit2, Trophy, Wrench, Award, User, Mail, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile/tablet menu when switching routes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const handleHomeClick = (e) => {
    setIsOpen(false);
    if (location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.pushState(null, "", "/");
    } else {
      navigate("/");
    }
  };

  const handleNavClick = (e, hashId) => {
    e.preventDefault();
    setIsOpen(false);

    if (location.pathname !== "/") {
      navigate(`/#${hashId}`);
      return;
    }

    setTimeout(() => {
      const element = document.getElementById(hashId);
      if (element) {
        const navHeight = 90;
        const targetY = element.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({
          top: Math.max(0, targetY),
          behavior: "smooth"
        });
        window.history.pushState(null, "", `#${hashId}`);
      }
    }, 50);
  };

  const navItems = [
    { label: "Projects", fullLabel: "Featured Projects", hash: "projects", icon: <FolderGit2 size={16} /> },
    { label: "CP", fullLabel: "Competitive Programming", hash: "cp", icon: <Trophy size={16} /> },
    { label: "Skills", fullLabel: "Technical Stack", hash: "skills", icon: <Wrench size={16} /> },
    { label: "Achievements", fullLabel: "Achievements", hash: "achievements", icon: <Award size={16} /> },
    { label: "About", fullLabel: "About Me", hash: "about", icon: <User size={16} /> },
    { label: "Contact", fullLabel: "Contact", hash: "contact", icon: <Mail size={16} /> },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-3 sm:px-6 md:px-8 py-3 sm:py-4">
      <nav 
        className={cn(
          "max-w-6xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3 rounded-[1.75rem] transition-all duration-300",
          "bg-slate-950/85 backdrop-blur-2xl border border-white/10 shadow-2xl",
          scrolled ? "shadow-black/60 scale-[0.98] border-white/15" : "scale-100",
          isOpen ? "rounded-[2rem] bg-slate-950/95" : ""
        )}
      >
        {/* Main Bar */}
        <div className="flex items-center justify-between gap-2">
          {/* Logo */}
          <Link 
            to="/" 
            onClick={handleHomeClick}
            className="group flex items-center gap-2.5 shrink-0 py-1"
          >
            <div className="size-8 sm:size-9 rounded-xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-extrabold text-xs shadow-md shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              YA
            </div>
            <span className="text-sm sm:text-base font-black tracking-tight font-heading text-white whitespace-nowrap">
              {siteConfig.name}
            </span>
          </Link>
          
          {/* Desktop & Tablet Navigation (MD and up: 768px+) */}
          <div className="hidden md:flex items-center gap-2 lg:gap-5 xl:gap-6">
            <div className="flex items-center gap-1 lg:gap-2 text-[11px] lg:text-xs font-semibold uppercase tracking-wider text-slate-300">
              {navItems.map((item) => (
                <button
                  key={item.hash}
                  onClick={(e) => handleNavClick(e, item.hash)}
                  className="px-2.5 lg:px-3 py-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-all cursor-pointer whitespace-nowrap active:scale-95"
                >
                  <span className="hidden lg:inline">{item.fullLabel}</span>
                  <span className="lg:hidden">{item.label}</span>
                </button>
              ))}
              
              <Link 
                to="/chat" 
                className="px-2.5 lg:px-3 py-1.5 rounded-lg text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 transition-all flex items-center gap-1 whitespace-nowrap active:scale-95"
              >
                <Sparkles size={13} />
                <span>AI Chat</span>
              </Link>
            </div>
            
            <a 
              href={siteConfig.links.resume} 
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 lg:px-4 py-1.5 lg:py-2 rounded-xl text-[11px] lg:text-xs font-bold uppercase tracking-wider bg-white text-slate-950 hover:bg-slate-200 active:scale-95 transition-all shadow-md font-heading whitespace-nowrap shrink-0"
            >
              <span>Resume</span>
              <ExternalLink size={12} />
            </a>
          </div>

          {/* Mobile Right Controls (< 768px) */}
          <div className="flex md:hidden items-center gap-2">
            <Link 
              to="/chat" 
              className="px-2.5 py-1.5 rounded-xl text-xs font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 flex items-center gap-1"
            >
              <Sparkles size={12} />
              <span>AI</span>
            </Link>

            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 -mr-1 text-slate-300 hover:text-white active:scale-90 transition-all rounded-xl hover:bg-white/5 cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel (< 768px) */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden md:hidden"
            >
              <div className="pt-3 pb-2 flex flex-col gap-1 border-t border-white/10 mt-3 text-xs uppercase tracking-wider font-bold">
                {navItems.map((item) => (
                  <button 
                    key={item.hash}
                    onClick={(e) => handleNavClick(e, item.hash)}
                    className="flex items-center gap-2.5 text-slate-300 hover:text-white hover:bg-white/5 py-2.5 px-3.5 rounded-xl transition-all text-left w-full cursor-pointer active:scale-[0.98]"
                  >
                    <span className="text-indigo-400">{item.icon}</span>
                    <span>{item.fullLabel}</span>
                  </button>
                ))}

                <Link 
                  to="/chat" 
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2.5 text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 py-2.5 px-3.5 rounded-xl transition-all"
                >
                  <Sparkles size={16} />
                  <span>Ask AI Assistant</span>
                </Link>
                
                <div className="pt-2 border-t border-white/5 mt-1">
                  <a 
                    href={siteConfig.links.resume} 
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="w-full py-3 rounded-xl text-center text-xs font-bold uppercase tracking-wider bg-white text-slate-950 hover:bg-slate-200 transition-all shadow-md font-heading flex items-center justify-center gap-2 active:scale-95"
                  >
                    <FileText size={14} />
                    <span>View Resume (PDF)</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
