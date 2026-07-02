/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { SkillCategory } from "../types";
import { Sparkles } from "lucide-react";

interface SkillGlowProps {
  categories: SkillCategory[];
}

export default function SkillGlow({ categories }: SkillGlowProps) {
  return (
    <div className="w-full flex flex-col gap-10 select-none">
      {/* Category Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category, catIdx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: catIdx * 0.1 }}
            className="glassmorphism rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-colors duration-300 flex flex-col h-full relative group"
          >
            {/* Soft decorative ambient glow backing behind category titles */}
            <div className="absolute top-0 right-10 w-24 h-24 bg-gradient-to-tr from-cyber-blue/5 to-cyber-purple/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            {/* Category header */}
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-4 h-4 text-cyber-cyan animate-pulse shrink-0" />
              <h4 className="text-sm font-mono font-bold tracking-widest text-white/90 uppercase">
                {category.title}
              </h4>
            </div>

            {/* Individual skills inside category */}
            <div className="flex flex-col gap-4">
              {category.skills.map((skill, skillIdx) => (
                <div key={skill.name} className="flex flex-col gap-1.5 relative group/skill">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-white/85 font-medium group-hover/skill:text-white transition-colors duration-200">
                      {skill.name}
                    </span>
                    <span className="text-muted font-mono tracking-wider">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Multi-layered futuristic loading bar with glow states */}
                  <div className="w-full h-1.5 bg-stroke/50 rounded-full overflow-hidden relative border border-white/5">
                    {/* Glowing progress line */}
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut", delay: skillIdx * 0.05 }}
                      className={`absolute top-0 left-0 h-full bg-gradient-to-r ${skill.color} rounded-full`}
                    />
                  </div>

                  {/* Soft background neon radial halo visible only on hover */}
                  <div className="absolute -inset-2 rounded-lg opacity-0 group-hover/skill:opacity-10 transition-opacity duration-300 bg-radial from-white to-transparent pointer-events-none -z-10" />
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
