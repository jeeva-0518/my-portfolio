/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { TimelineNode } from "../types";
import { Briefcase, GraduationCap, Calendar, CheckCircle2 } from "lucide-react";

interface TimelineProps {
  experience: TimelineNode[];
  education: TimelineNode[];
}

export default function Timeline({ experience, education }: TimelineProps) {
  const [activeTab, setActiveTab] = useState<"experience" | "education">("experience");

  const activeNodes = activeTab === "experience" ? experience : education;

  return (
    <div className="w-full flex flex-col gap-10 select-none">
      {/* 1. Neon Selector Tab */}
      <div className="flex justify-center">
        <div className="relative inline-flex p-1.5 rounded-full bg-[#101010] border border-stroke/50">
          {/* Sliding neon highlight background */}
          <div className="absolute inset-1.5 w-[calc(50%-6px)] h-[calc(100%-12px)] rounded-full transition-transform duration-500 ease-out z-0">
            <div
              className={`w-full h-full rounded-full transition-all duration-500 ${
                activeTab === "experience"
                  ? "translate-x-0 bg-cyber-blue shadow-lg shadow-cyber-blue/30"
                  : "translate-x-full bg-cyber-purple shadow-lg shadow-cyber-purple/30"
              }`}
            />
          </div>

          <button
            onClick={() => setActiveTab("experience")}
            className={`relative z-10 flex items-center gap-2 text-xs md:text-sm font-semibold rounded-full px-6 py-2.5 transition-colors duration-300 cursor-pointer ${
              activeTab === "experience" ? "text-[#050505]" : "text-muted hover:text-white"
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Professional Experience</span>
          </button>

          <button
            onClick={() => setActiveTab("education")}
            className={`relative z-10 flex items-center gap-2 text-xs md:text-sm font-semibold rounded-full px-6 py-2.5 transition-colors duration-300 cursor-pointer ${
              activeTab === "education" ? "text-white" : "text-muted hover:text-white"
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Academic Pathway</span>
          </button>
        </div>
      </div>

      {/* 2. Timeline Body */}
      <div className="relative max-w-2xl mx-auto w-full pt-4">
        {/* Glowing vertical laser center line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-stroke/60 overflow-hidden">
          <motion.div
            animate={{
              y: ["-100%", "200%"]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
            className={`w-full h-24 rounded-full ${
              activeTab === "experience"
                ? "bg-gradient-to-b from-transparent via-cyber-blue to-transparent"
                : "bg-gradient-to-b from-transparent via-cyber-purple to-transparent"
            }`}
          />
        </div>

        {/* Nodes */}
        <div className="flex flex-col gap-12">
          {activeNodes.map((node, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative flex flex-col md:flex-row items-start w-full ${
                  isLeft ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Node indicator dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-[7px] top-1.5 z-20 flex items-center justify-center">
                  <div
                    className={`w-4 h-4 rounded-full border-2 bg-[#050505] transition-all duration-500 ${
                      activeTab === "experience"
                        ? "border-cyber-blue shadow-[0_0_10px_rgba(0,240,255,0.6)]"
                        : "border-cyber-purple shadow-[0_0_10px_rgba(189,0,255,0.6)]"
                    }`}
                  />
                </div>

                {/* Content Card container */}
                <div className={`w-full pl-12 md:pl-0 md:w-[46%] ${isLeft ? "md:text-right md:pr-0" : "md:pl-0"}`}>
                  <div className="glassmorphism rounded-2xl p-6 border border-white/5 hover:border-white/10 hover:shadow-lg transition-all duration-300 relative group overflow-hidden">
                    {/* Corner gradient accents on hover */}
                    <div
                      className={`absolute top-0 inset-x-0 h-[1.5px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r ${
                        activeTab === "experience"
                          ? "from-cyber-blue via-transparent to-transparent"
                          : "from-cyber-purple via-transparent to-transparent"
                      }`}
                    />

                    {/* Date label */}
                    <div
                      className={`inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider mb-3 ${
                        activeTab === "experience" ? "text-cyber-blue" : "text-cyber-purple"
                      }`}
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{node.date}</span>
                    </div>

                    {/* Title */}
                    <h4 className="text-lg md:text-xl font-display italic text-white mb-1 group-hover:text-white/100 transition-colors duration-300">
                      {node.title}
                    </h4>

                    {/* Subtitle */}
                    <h5 className="text-xs font-mono text-white/55 tracking-widest uppercase mb-4">
                      {node.subtitle}
                    </h5>

                    {/* Core description text */}
                    <p className="text-xs text-muted leading-relaxed mb-4">
                      {node.description}
                    </p>

                    {/* Highlights check list */}
                    <ul className={`space-y-2 text-xs text-muted ${isLeft ? "md:text-right" : "text-left"}`}>
                      {node.highlights.map((highlight, idx) => (
                        <li
                          key={idx}
                          className={`flex items-start gap-2 ${
                            isLeft ? "md:flex-row-reverse md:gap-2 text-right" : "text-left"
                          }`}
                        >
                          <CheckCircle2
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              activeTab === "experience" ? "text-cyber-blue/70" : "text-cyber-purple/70"
                            }`}
                          />
                          <span className="leading-relaxed">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Blank space on the other side */}
                <div className="hidden md:block w-[46%]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
