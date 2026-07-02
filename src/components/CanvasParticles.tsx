/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  glow: boolean;
}

interface TechBubble {
  name: string;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  targetX: number;
  targetY: number;
}

const TECH_ITEMS = [
  { name: "Python", color: "#00f0ff" },
  { name: "Java", color: "#bd00ff" },
  { name: "Flutter", color: "#00ffcc" },
  { name: "React", color: "#00f0ff" },
  { name: "HTML5", color: "#4e85bf" },
  { name: "CSS3", color: "#89aacc" },
  { name: "Node.js", color: "#bd00ff" },
  { name: "SQL", color: "#00f0ff" },
  { name: "Git", color: "#4e85bf" },
  { name: "TensorFlow", color: "#ff007c" },
  { name: "Power BI", color: "#bd00ff" },
  { name: "Tableau", color: "#00ffcc" }
];

export default function CanvasParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, isHovering: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track mouse
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.isHovering = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.isHovering = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Handle Resize using ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        width = canvas.width = entry.contentRect.width || window.innerWidth;
        height = canvas.height = entry.contentRect.height || window.innerHeight;
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // Initialize particles (background stars/dust in 3D perspective)
    const particleCount = 65;
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 800 + 100, // 3D depth
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.5 + 0.5,
        color: Math.random() > 0.6 ? "#00f0ff" : Math.random() > 0.5 ? "#bd00ff" : "#ffffff",
        glow: Math.random() > 0.75
      });
    }

    // Initialize Floating Technology Holograms
    const techBubbles: TechBubble[] = TECH_ITEMS.map((tech, i) => {
      const angle = (i / TECH_ITEMS.length) * Math.PI * 2;
      const radius = Math.min(width, height) * 0.35 + Math.random() * 50;
      const bx = width / 2 + Math.cos(angle) * radius;
      const by = height / 2 + Math.sin(angle) * radius;
      return {
        name: tech.name,
        x: bx,
        y: by,
        z: Math.random() * 400 + 100,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.max(12, Math.random() * 6 + 10),
        color: tech.color,
        targetX: bx,
        targetY: by
      };
    });

    // Draw Loop
    const draw = () => {
      // Clear with dark cyber black fade
      ctx.fillStyle = "rgba(5, 5, 5, 0.2)";
      ctx.fillRect(0, 0, width, height);

      // Damp mouse tracking
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;

      // 1. Draw subtle background coordinate grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.015)";
      ctx.lineWidth = 1;
      const gridSize = 100;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 2. Update & Draw Particles (3D Starfield)
      particles.forEach((p) => {
        // Apply tiny drift
        p.x += p.vx;
        p.y += p.vy;

        // Mouse Parallax (based on depth Z)
        const parallaxFactor = 100 / p.z;
        const displayX = p.x + (mouseX - width / 2) * parallaxFactor;
        const displayY = p.y + (mouseY - height / 2) * parallaxFactor;

        // Boundary wrap
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Render point
        ctx.beginPath();
        ctx.arc(displayX, displayY, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Glow effects for certain star nodes
        if (p.glow) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(displayX, displayY, p.radius + 1, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
          ctx.fill();
          ctx.shadowBlur = 0; // reset
        }
      });

      // 3. Draw Connecting web threads between close background particles
      ctx.strokeStyle = "rgba(0, 240, 255, 0.03)";
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            const displayX1 = p1.x + (mouseX - width / 2) * (100 / p1.z);
            const displayY1 = p1.y + (mouseY - height / 2) * (100 / p1.z);
            const displayX2 = p2.x + (mouseX - width / 2) * (100 / p2.z);
            const displayY2 = p2.y + (mouseY - height / 2) * (100 / p2.z);

            ctx.beginPath();
            ctx.moveTo(displayX1, displayY1);
            ctx.lineTo(displayX2, displayY2);
            ctx.stroke();
          }
        }
      }

      // 4. Update & Draw Tech Bubbles (floating holograms with magnetic feedback)
      techBubbles.forEach((tb) => {
        tb.x += tb.vx;
        tb.y += tb.vy;

        // Restoring force to stay in relative bounds
        const centerX = width / 2;
        const centerY = height / 2;
        const distFromCenter = Math.sqrt((tb.x - centerX) ** 2 + (tb.y - centerY) ** 2);
        if (distFromCenter > Math.min(width, height) * 0.48) {
          tb.vx += (centerX - tb.x) * 0.0001;
          tb.vy += (centerY - tb.y) * 0.0001;
        }

        // Magnetic Attraction / Avoidance of the cursor
        const dx = mouseX - tb.x;
        const dy = mouseY - tb.y;
        const distToMouse = Math.sqrt(dx * dx + dy * dy);

        let displayX = tb.x;
        let displayY = tb.y;

        if (distToMouse < 220 && mouseRef.current.isHovering) {
          // Magnetically drift toward mouse slightly, with high responsiveness
          const force = (220 - distToMouse) * 0.15;
          displayX += (dx / distToMouse) * force;
          displayY += (dy / distToMouse) * force;
        }

        // Perspective scaling
        const depthScale = 300 / tb.z;
        const finalSize = tb.size * depthScale;

        // Draw glowing neon bubble rim
        ctx.beginPath();
        ctx.arc(displayX, displayY, finalSize + 4, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${tb.color === "#00f0ff" ? "0, 240, 255" : tb.color === "#bd00ff" ? "189, 0, 255" : "0, 255, 204"}, 0.12)`;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(displayX, displayY, finalSize, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(10, 10, 10, 0.75)";
        ctx.strokeStyle = `rgba(${tb.color === "#00f0ff" ? "0, 240, 255" : tb.color === "#bd00ff" ? "189, 0, 255" : "0, 255, 204"}, 0.4)`;
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 8;
        ctx.shadowColor = tb.color;
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0; // reset

        // Draw inner dot
        ctx.beginPath();
        ctx.arc(displayX - finalSize * 0.3, displayY - finalSize * 0.3, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
        ctx.fill();

        // Draw text
        ctx.fillStyle = "#ffffff";
        ctx.font = `${Math.max(8, 8.5 * depthScale)}px "Inter", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(tb.name, displayX, displayY);
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <canvas ref={canvasRef} className="block w-full h-full opacity-65" />
    </div>
  );
}
