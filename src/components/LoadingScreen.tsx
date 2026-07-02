/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoadingScreenProps {
  onComplete: () => void;
}

const ROTATING_WORDS = ["Design", "Create", "Inspire", "Analyze", "Optimize"];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const startTimeRef = useRef<number | null>(null);
  const duration = 2700; // 2700ms loading phase

  useEffect(() => {
    // 1. Precise requestAnimationFrame Counter (0 to 100)
    let animationFrameId: number;

    const updateCounter = (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const currentCount = Math.floor(progress * 100);

      setCount(currentCount);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCounter);
      } else {
        // Delay 400ms after reaching 100 before calling onComplete
        const timeoutId = setTimeout(() => {
          onComplete();
        }, 400);
        return () => clearTimeout(timeoutId);
      }
    };

    animationFrameId = requestAnimationFrame(updateCounter);

    // 2. Rotating words cycling every 900ms
    const intervalId = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 900);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(intervalId);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-[#050505] flex flex-col justify-between p-6 md:p-12 selection:bg-transparent">
      {/* Top Bar */}
      <div className="flex justify-between items-start w-full">
        {/* Top-left: "Portfolio" label with animation */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-1"
        >
          <span className="text-[10px] md:text-xs text-muted uppercase tracking-[0.3em]">
            JEEVA S // PORTFOLIO '26
          </span>
          <span className="text-[9px] text-cyber-blue font-mono tracking-wider">
            SYSTEM_STATUS: LOADING_NEURAL_MESH_v1.0
          </span>
        </motion.div>

        {/* Top-right: Subtle glowing system node */}
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-pulse glow-blue" />
          <span className="text-[9px] text-muted font-mono tracking-widest uppercase">
            EST_RECON_TIME: {count < 100 ? `${Math.ceil(((100 - count) * duration) / 10000)}s` : "0s"}
          </span>
        </div>
      </div>

      {/* Center Display: Rotating creative verbs + Futuristic AI themed logo */}
      <div className="flex flex-col items-center justify-center gap-8 my-auto">
        {/* Concentric rotating glowing SVG orbit rings (The AI core logo) */}
        <div className="relative w-36 h-36 flex items-center justify-center select-none">
          {/* Outermost cyan pulsing ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border border-cyber-cyan/20 border-t-cyber-cyan border-b-cyber-cyan rounded-full"
          />

          {/* Middle purple reverse-rotating ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
            className="absolute inset-2 border border-cyber-purple/20 border-l-cyber-purple border-r-cyber-purple rounded-full"
          />

          {/* Inner blue ring with pulsing particles */}
          <motion.div
            animate={{ scale: [0.95, 1.05, 0.95] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-5 border border-cyber-blue/30 rounded-full flex items-center justify-center"
          >
            {/* Center pulsing core hologram */}
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyber-blue to-cyber-purple flex items-center justify-center glow-blue">
              {/* Intelligent AI brain node glyph */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 animate-pulse"
              >
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                <path d="M12 6v12M6 12h12M7.75 7.75l8.5 8.5M7.75 16.25l8.5-8.5" />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Dynamic loading verb display */}
        <div className="h-16 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={wordIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 0.85 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="text-3xl md:text-5xl lg:text-6xl font-display italic text-text-primary/95 text-center tracking-wide"
            >
              {ROTATING_WORDS[wordIndex]}...
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Bar: Loading numerical feedback & progress bar */}
      <div className="w-full flex flex-col gap-4">
        <div className="flex justify-between items-end">
          <div className="flex flex-col">
            <span className="text-[10px] text-muted uppercase tracking-[0.2em] mb-1">
              DATA STREAMING
            </span>
            <span className="text-xs font-mono text-cyber-blue/80 uppercase tracking-widest">
              {count < 30
                ? "Connecting core analytics..."
                : count < 60
                  ? "Hydrating interactive visualization dashboards..."
                  : count < 90
                    ? "Compiling ML neural networks..."
                    : "Finalizing cybernetic aesthetic overlays..."}
            </span>
          </div>

          {/* Bottom-right: Counter display */}
          <div className="text-5xl md:text-7xl lg:text-8xl font-display text-text-primary leading-none tracking-tighter tabular-nums select-none">
            {String(count).padStart(3, "0")}
          </div>
        </div>

        {/* Bottom progress bar */}
        <div className="w-full h-[3px] bg-stroke/30 rounded-full overflow-hidden relative">
          <div
            className="absolute top-0 left-0 h-full accent-gradient transition-all duration-75 ease-out rounded-full"
            style={{
              width: `${count}%`,
              boxShadow: "0 0 10px rgba(137, 170, 204, 0.65)"
            }}
          />
        </div>
      </div>
    </div>
  );
}
