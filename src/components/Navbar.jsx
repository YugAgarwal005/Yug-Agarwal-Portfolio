import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { siteConfig } from "@/src/lib/site";
import { Menu, X, ExternalLink, Sparkles, FolderGit2, Trophy, Wrench, Award, User, Mail, FileText } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when switching routes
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
        const navHeight = 80;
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
    { label: "Projects", fullLabel: "Projects", hash: "projects", icon: <FolderGit2 size={15} /> },
    { label: "CP", fullLabel: "Competitive Programming", hash: "cp", icon: <Trophy size={15} /> },
    { label: "Skills", fullLabel: "Skills", hash: "skills", icon: <Wrench size={15} /> },
    { label: "Achievements", fullLabel: "Achievements", hash: "achievements", icon: <Award size={15} /> },
    { label: "About", fullLabel: "About", hash: "about", icon: <User size={15} /> },
    { label: "Contact", fullLabel: "Contact", hash: "contact", icon: <Mail size={15} /> },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-200 ${
        scrolled 
          ? "bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-xs" 
          : "bg-white/80 backdrop-blur-xs border-b border-gray-100"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link 
            to="/" 
            onClick={handleHomeClick}
            className="flex items-center gap-2.5 text-gray-900 group"
          >
            <div className="size-7 rounded-md bg-blue-600 text-white flex items-center justify-center text-xs font-bold font-mono">
              YA
            </div>
            <span className="text-sm sm:text-base font-bold tracking-tight text-gray-900 group-hover:text-blue-600 transition-colors">
              {siteConfig.name}
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            <div className="flex items-center gap-1 text-xs lg:text-sm font-medium text-gray-600">
              {navItems.map((item) => (
                <button
                  key={item.hash}
                  onClick={(e) => handleNavClick(e, item.hash)}
                  className="px-2.5 lg:px-3 py-1.5 rounded-md hover:text-blue-600 hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span className="hidden lg:inline">{item.fullLabel}</span>
                  <span className="lg:hidden">{item.label}</span>
                </button>
              ))}
              
              <Link 
                to="/chat" 
                className="px-2.5 py-1.5 rounded-md text-blue-600 hover:bg-blue-50 transition-colors flex items-center gap-1 font-medium whitespace-nowrap ml-1"
              >
                <Sparkles size={13} />
                <span>AI Chat</span>
              </Link>
            </div>
            
            <div className="h-4 w-[1px] bg-gray-200 mx-2" />

            <a 
              href={siteConfig.links.resume} 
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-xs shrink-0"
            >
              <span>Resume</span>
              <ExternalLink size={12} />
            </a>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-2">
            <Link 
              to="/chat" 
              className="px-2 py-1 rounded-md text-xs font-medium text-blue-600 bg-blue-50 border border-blue-200 flex items-center gap-1"
            >
              <Sparkles size={12} />
              <span>AI</span>
            </Link>

            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="overflow-hidden md:hidden border-t border-gray-200 bg-white py-3"
            >
              <div className="flex flex-col gap-1 text-sm font-medium">
                {navItems.map((item) => (
                  <button 
                    key={item.hash}
                    onClick={(e) => handleNavClick(e, item.hash)}
                    className="flex items-center gap-2.5 text-gray-700 hover:text-blue-600 hover:bg-gray-50 py-2 px-3 rounded-md transition-colors text-left w-full cursor-pointer"
                  >
                    <span className="text-gray-400">{item.icon}</span>
                    <span>{item.fullLabel}</span>
                  </button>
                ))}

                <Link 
                  to="/chat" 
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2.5 text-blue-600 hover:bg-blue-50 py-2 px-3 rounded-md transition-colors"
                >
                  <Sparkles size={15} />
                  <span>Ask AI Assistant</span>
                </Link>
                
                <div className="pt-2 border-t border-gray-100 mt-2">
                  <a 
                    href={siteConfig.links.resume} 
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="w-full py-2 px-3 rounded-md text-center text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors flex items-center justify-center gap-1.5"
                  >
                    <FileText size={13} />
                    <span>View Resume (PDF)</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
