/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { Github, Linkedin, Mail, Code2, Terminal, ExternalLink, Globe, Copy, Check } from "lucide-react";
import { siteConfig } from "@/src/lib/site";
import Navbar from "@/src/components/Navbar";
import Home from "@/src/pages/Home";
import ChatPage from "@/src/pages/ChatPage";
import ChatWidget from "@/src/components/chat/ChatWidget";

// Smooth hash and top scrolling handler across route changes
function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const timer = setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const navHeight = 80;
          const targetY = element.getBoundingClientRect().top + window.pageYOffset - navHeight;
          window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
        }
      }, 100);
      return () => clearTimeout(timer);
    } else if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, hash]);

  return null;
}

function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(siteConfig.links.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer className="border-t border-gray-200 bg-slate-50 text-gray-600 py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 pb-12">
          {/* Branding & Mission */}
          <div className="md:col-span-5 space-y-4">
            <div className="space-y-2">
              <Link to="/" className="text-xl font-bold tracking-tight text-gray-900 flex items-center gap-1.5">
                <span>{siteConfig.name}</span>
                <span className="text-blue-600 font-extrabold">.</span>
              </Link>
              <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                {siteConfig.role} • Pre-Final Year @ IIIT Bhubaneswar
              </p>
            </div>
            
            <div className="flex items-center gap-2 pt-1">
              <a 
                href={siteConfig.links.github} 
                target="_blank" 
                rel="noreferrer" 
                className="size-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:border-gray-300 transition-colors shadow-xs" 
                title="GitHub"
              >
                <Github size={16} />
              </a>
              <a 
                href={siteConfig.links.linkedin} 
                target="_blank" 
                rel="noreferrer" 
                className="size-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:border-gray-300 transition-colors shadow-xs" 
                title="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <button 
                onClick={handleCopy}
                className="size-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:border-gray-300 transition-colors shadow-xs relative cursor-pointer"
                title="Copy Email (imyug2005@gmail.com)"
                aria-label="Copy Email"
              >
                {copied ? <Check size={16} className="text-emerald-600" /> : <Mail size={16} />}
                {copied && (
                  <span className="absolute -top-7 px-2 py-0.5 rounded-md bg-gray-900 text-[10px] font-semibold text-white whitespace-nowrap shadow-sm">
                    Copied!
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Navigation Links Grid */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 text-xs">
            <div className="space-y-3">
              <h4 className="font-semibold uppercase tracking-wider text-gray-900">Sections</h4>
              <ul className="space-y-2">
                <li><Link to="/#projects" className="text-gray-600 hover:text-blue-600 transition-colors">Featured Projects</Link></li>
                <li><Link to="/#cp" className="text-gray-600 hover:text-blue-600 transition-colors">Competitive Programming</Link></li>
                <li><Link to="/#skills" className="text-gray-600 hover:text-blue-600 transition-colors">Technical Skills</Link></li>
                <li><Link to="/#achievements" className="text-gray-600 hover:text-blue-600 transition-colors">Achievements</Link></li>
                <li><Link to="/#about" className="text-gray-600 hover:text-blue-600 transition-colors">About Me</Link></li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold uppercase tracking-wider text-gray-900">Coding Profiles</h4>
              <ul className="space-y-2">
                <li><a href={siteConfig.links.codeforces} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-1.5"><Code2 size={13} /> Codeforces (1554)</a></li>
                <li><a href={siteConfig.links.codechef} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-1.5"><Globe size={13} /> CodeChef (4★ 1812)</a></li>
                <li><a href={siteConfig.links.leetcode} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-1.5"><Terminal size={13} /> LeetCode (1840)</a></li>
                <li><a href={siteConfig.links.codolio} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-1.5"><ExternalLink size={13} /> Codolio Tracker</a></li>
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h4 className="font-semibold uppercase tracking-wider text-gray-900">Direct Contact</h4>
              <ul className="space-y-2">
                <li>
                  <a href={siteConfig.links.resume} target="_blank" rel="noreferrer" className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1">
                    <span>View Resume (PDF)</span>
                    <ExternalLink size={12} />
                  </a>
                </li>
                <li>
                  <Link to="/chat" className="text-gray-600 hover:text-blue-600 font-medium">
                    AI Assistant
                  </Link>
                </li>
                <li className="pt-1">
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-gray-100 text-gray-700 border border-gray-200 text-xs transition-colors cursor-pointer"
                  >
                    {copied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                    <span>{copied ? "Copied Email" : siteConfig.links.email}</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <div>
            © {new Date().getFullYear()} Yug Agarwal. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-emerald-500" />
            <span>Open for Summer / Fall Software Engineering Internships</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <div className="min-h-screen bg-white text-gray-900 font-sans flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chat" element={<ChatPage />} />
          </Routes>
        </main>
        <ChatWidget />
        <Footer />
      </div>
    </BrowserRouter>
  );
}
