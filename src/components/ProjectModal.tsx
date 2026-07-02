/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Project } from "../types";
import { X, Github, ExternalLink, Cpu } from "lucide-react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 select-none">
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050505]/85 backdrop-blur-md cursor-zoom-out"
          />

          {/* Modal Card body */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            className="relative w-full max-w-3xl glassmorphism-cyber rounded-3xl overflow-hidden shadow-2xl shadow-cyber-blue/10 flex flex-col max-h-[90vh] z-10"
          >
            {/* Header / Image section */}
            <div className="relative h-48 md:h-72 w-full overflow-hidden border-b border-stroke/50">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              {/* Radial gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent opacity-90" />
              <div className="absolute inset-0 bg-black/20" />

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-[#050505]/70 border border-white/10 text-white hover:text-cyber-blue hover:border-cyber-blue hover:scale-105 transition-all duration-300 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Float Category Tag */}
              <div className="absolute bottom-4 left-6 flex items-center gap-2">
                <span className="px-3 py-1 text-[10px] font-mono tracking-widest uppercase rounded-full bg-cyber-blue/10 border border-cyber-blue/30 text-cyber-blue glow-blue">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Scrollable contents */}
            <div className="p-6 md:p-8 overflow-y-auto flex-1 custom-scrollbar">
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-display italic text-white tracking-wide mb-2">
                    {project.title}
                  </h3>
                  <div className="w-12 h-0.5 cyber-gradient rounded-full" />
                </div>

                {/* Long description text */}
                <div className="text-muted text-sm md:text-base leading-relaxed space-y-4">
                  <p>{project.longDescription}</p>
                </div>

                {/* Technologies List */}
                <div className="flex flex-col gap-3 pt-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-white/70 uppercase tracking-widest">
                    <Cpu className="w-4 h-4 text-cyber-purple" />
                    <span>Architectural Stack</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono text-white/90 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full hover:border-cyber-blue/40 transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-stroke/50">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/15 bg-white/5 text-white text-sm font-medium hover:bg-white/10 hover:border-cyber-blue/50 transition-all duration-300 group"
                    >
                      <Github className="w-4 h-4 text-muted group-hover:text-cyber-blue transition-colors duration-300" />
                      <span>Source Repository</span>
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-[#050505] text-sm font-semibold hover:bg-cyber-blue hover:text-[#050505] transition-all duration-300 shadow-md hover:shadow-cyber-blue/30"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Explore Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
