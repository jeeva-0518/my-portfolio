/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface NavbarProps {
  onNavClick: (targetId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavClick, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoHovered, setLogoHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 select-none">
      <div
        className={`inline-flex items-center rounded-full transition-all duration-300 backdrop-blur-md border border-white/10 bg-[#0a0a0a]/75 px-3 py-2 ${
          isScrolled ? "shadow-lg shadow-black/40 scale-95 border-cyber-blue/20" : "scale-100"
        }`}
      >
        {/* 1. Logo Ring */}
        <button
          onClick={() => onNavClick("home")}
          onMouseEnter={() => setLogoHovered(true)}
          onMouseLeave={() => setLogoHovered(false)}
          className="relative w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110 focus:outline-none"
        >
          {/* Accent gradient border that reverses direction on hover */}
          <div
            className={`absolute inset-0 rounded-full p-[1.5px] transition-all duration-500 ${
              logoHovered ? "rotate-180 bg-gradient-to-l" : "rotate-0 bg-gradient-to-r"
            } from-[#00f0ff] via-[#bd00ff] to-[#00ffcc]`}
          >
            {/* Inner bg-bg circle */}
            <div className="w-full h-full rounded-full bg-[#050505] flex items-center justify-center">
              <span className="font-display italic text-[13px] font-bold text-white tracking-tighter">
                JS
              </span>
            </div>
          </div>
        </button>

        {/* 2. Divider */}
        <div className="w-px h-5 bg-stroke mx-3 hidden sm:block" />

        {/* 3. Nav Links */}
        <div className="flex items-center gap-1 sm:gap-2">
          {[
            { label: "Home", id: "home" },
            { label: "Work", id: "work" },
            { label: "Credentials", id: "credentials" },
            { label: "Services", id: "services" }
          ].map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavClick(item.id)}
                className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 font-medium cursor-pointer ${
                  isActive
                    ? "text-white bg-white/10 shadow-inner shadow-white/5 border border-white/5"
                    : "text-muted hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* 4. Divider */}
        <div className="w-px h-5 bg-stroke mx-3" />

        {/* 5. "Say hi" button with custom gradient hover border ring behind */}
        <button
          onClick={() => onNavClick("contact")}
          className="group relative inline-flex items-center justify-center rounded-full text-xs sm:text-sm font-medium cursor-pointer focus:outline-none"
        >
          {/* Absolute glow border shown on hover */}
          <span className="absolute -inset-[1.5px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 cyber-gradient blur-[2px]" />

          {/* Inner content wrapper */}
          <span className="relative flex items-center gap-1 bg-[#121212] border border-white/5 group-hover:border-transparent text-white rounded-full px-4 py-1.5 sm:py-2 transition-colors duration-300">
            Say hi <span className="font-sans inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
          </span>
        </button>
      </div>
    </nav>
  );
}
