/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import gsap from "gsap";
import {
  BarChart3,
  TrendingUp,
  LineChart,
  Layout,
  Database,
  Cpu,
  Smartphone,
  Globe,
  ArrowRight,
  Sparkles,
  ExternalLink,
  Github,
  Mail,
  Linkedin,
  Instagram,
  BrainCircuit
} from "lucide-react";

// Types & Data
import { Project, JournalEntry } from "./types";
import {
  projects,
  journalEntries,
  experienceTimeline,
  educationTimeline,
  skillCategories,
  certifications,
  services
} from "./data";

// Components
import LoadingScreen from "./components/LoadingScreen";
import BackgroundVideo from "./components/BackgroundVideo";
import Navbar from "./components/Navbar";
import CanvasParticles from "./components/CanvasParticles";
import ProjectModal from "./components/ProjectModal";
import Timeline from "./components/Timeline";
import SkillGlow from "./components/SkillGlow";
import Certificates from "./components/Certificates";
import ContactForm from "./components/ContactForm";
import ProfilePicture from "./components/ProfilePicture";

// Helper for dynamic Lucide icons mapping in Services
function getServiceIcon(iconName: string) {
  switch (iconName) {
    case "BarChart3":
      return <BarChart3 className="w-6 h-6 text-cyber-blue" />;
    case "TrendingUp":
      return <TrendingUp className="w-6 h-6 text-cyber-purple" />;
    case "LineChart":
      return <LineChart className="w-6 h-6 text-cyber-cyan" />;
    case "Layout":
      return <Layout className="w-6 h-6 text-cyber-blue" />;
    case "Database":
      return <Database className="w-6 h-6 text-cyber-purple" />;
    case "Cpu":
      return <Cpu className="w-6 h-6 text-cyber-cyan" />;
    case "BrainCircuit":
      return <BrainCircuit className="w-6 h-6 text-cyber-blue" />;
    case "Smartphone":
      return <Smartphone className="w-6 h-6 text-cyber-cyan" />;
    case "Globe":
      return <Globe className="w-6 h-6 text-cyber-purple" />;
    default:
      return <Cpu className="w-6 h-6 text-white" />;
  }
}

const ROLES = [
  "Data Analyst",
  "AI Engineer",
  "ML Specialist",
  "Frontend Developer",
  "Backend Developer",
  "Flutter Developer",
  "React Developer",
  "Java Developer",
  "Python Programmer"
];

const EXPLORATIONS = [
  {
    id: "ex-1",
    title: "Quantum HUD Nodes",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=500&q=80",
    desc: "Analytical dashboard layouts mapping deep satellite vectors."
  },
  {
    id: "ex-2",
    title: "Syntactic Flow lines",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=500&q=80",
    desc: "Aesthetic neural net models built with recursive custom libraries."
  },
  {
    id: "ex-3",
    title: "Abstract Glass Prisms",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=500&q=80",
    desc: "Glassmorphism layouts pulsing under reactive neon hues."
  },
  {
    id: "ex-5",
    title: "Embedded Silicon Core",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=500&q=80",
    desc: "B.Tech hardware simulations mapping predictive thermal registers."
  },
  {
    id: "ex-6",
    title: "Fluid Cosmic Vectors",
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=500&q=80",
    desc: "Color-gradient fields rendered dynamically using Three canvas buffers."
  }
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [roleIndex, setRoleIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedExploration, setSelectedExploration] = useState<typeof EXPLORATIONS[0] | null>(null);

  // Refs for GSAP scroll pins & entrances
  const heroRef = useRef<HTMLDivElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const exploreContainerRef = useRef<HTMLDivElement | null>(null);
  const [isExploreContainerHydrated, setIsExploreContainerHydrated] = useState(false);

  // Framer Motion Scroll trackers for Parallax gallery (Visual Playground)
  const { scrollYProgress } = useScroll({
    target: isExploreContainerHydrated ? exploreContainerRef : undefined,
    offset: ["start end", "end start"]
  });

  // Calculate separate offsets for alternate columns to give an organic parallax drift
  const yColumn1 = useTransform(scrollYProgress, [0, 1], [40, -140]);
  const yColumn2 = useTransform(scrollYProgress, [0, 1], [-40, 140]);

  // 1. Cycle hero roles
  useEffect(() => {
    if (isLoading) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isLoading]);

  // 2. Track window mouse glow coordinates for body radial effect
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      document.body.style.setProperty("--x", `${e.clientX}px`);
      document.body.style.setProperty("--y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", handleGlobalMouseMove);
    return () => window.removeEventListener("mousemove", handleGlobalMouseMove);
  }, []);

  // 3. Viewport scroll observer to update navigation menu items
  useEffect(() => {
    if (isLoading) return;
    const sections = ["home", "work", "credentials", "services", "contact"];
    const observers = sections.map((sectId) => {
      const el = document.getElementById(sectId);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(sectId);
          }
        },
        { threshold: 0.25, rootMargin: "-80px 0px -40% 0px" }
      );
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) {
          obs.observer.unobserve(obs.el);
        }
      });
    };
  }, [isLoading]);

  // 4. GSAP animations (Entrance, Marquees)
  useEffect(() => {
    if (isLoading) return;

    // A. Hero entrance timeline
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(
      ".blur-in",
      { opacity: 0, filter: "blur(10px)", y: 20 },
      { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.1, delay: 0.3 }
    ).fromTo(
      ".name-reveal",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.2, delay: -0.8 }
    );

    // B. Footer marquee horizontal continuous sliding loop
    const marquee = marqueeRef.current;
    if (marquee) {
      gsap.to(marquee, {
        xPercent: -50,
        ease: "none",
        duration: 25,
        repeat: -1
      });
    }
  }, [isLoading]);

  // Smooth scroll helper
  const handleNavClick = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="relative min-h-screen text-text-primary bg-[#050505] selection:bg-cyber-blue/20 selection:text-white">
      {/* Dynamic backdrop cursor glow stream */}
      <div className="cursor-glow" />

      {/* SECTION 1: LOADING SCREEN */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {!isLoading && (
        <>
          {/* FLOATING HEADER NAVBAR */}
          <Navbar onNavClick={handleNavClick} activeSection={activeSection} />

          {/* SECTION 2: HERO */}
          <section
            id="home"
            ref={heroRef}
            className="relative h-screen w-full flex flex-col items-center justify-center text-center px-6 overflow-hidden select-none"
          >
            {/* Background HLS streams */}
            <BackgroundVideo overlayClass="bg-black/35" fadeHeightClass="h-56" />

            {/* Glowing spatial particles overlay */}
            <CanvasParticles />

            {/* Core Hero textual content */}
            <div className="relative z-10 max-w-4xl flex flex-col items-center gap-1 mt-12 md:mt-16">
              {/* Eyebrow Label */}
              <span className="blur-in text-[10px] sm:text-xs text-muted font-mono tracking-[0.3em] uppercase mb-5 inline-block border border-white/5 rounded-full px-4 py-1.5 bg-white/[0.02]">
                COLLECTION '26 // JEEVA S
              </span>

              {/* Title Header */}
              <h1 className="name-reveal text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display italic text-white leading-[0.95] tracking-tight mb-6">
                Jeeva S
              </h1>

              {/* Cycling animated subtitle role node */}
              <div className="blur-in text-base sm:text-lg md:text-xl font-normal tracking-wide text-muted mb-6 flex flex-wrap items-center justify-center gap-1.5 h-10">
                <span>A</span>
                <div className="relative inline-block h-8 px-2 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={roleIndex}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: -15, y: -15 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="font-display italic text-white text-xl sm:text-2xl font-semibold border-b border-cyber-cyan/30 tracking-wide text-cyber-cyan glow-blue inline-block"
                    >
                      {ROLES[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span>.</span>
              </div>

              {/* Description */}
              <p className="blur-in text-xs sm:text-sm md:text-base text-muted max-w-lg leading-relaxed mb-10 text-center">
                Specializing in building intelligent systems, compiling complex predictive analytics pipelines, and crafting high-fidelity cybernetic full stack web/mobile platforms.
              </p>

              {/* Action Buttons Call to action */}
              <div className="blur-in flex flex-col sm:flex-row items-center gap-4 justify-center">
                {/* Works Button */}
                <button
                  onClick={() => handleNavClick("work")}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white text-[#050505] hover:bg-[#050505] hover:text-white border border-transparent hover:border-white/10 shadow-lg hover:shadow-white/5 transition-all duration-300 transform hover:scale-105 cursor-pointer"
                >
                  See Works
                </button>

                {/* Contact Button */}
                <button
                  onClick={() => handleNavClick("contact")}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#050505]/70 border border-stroke text-white hover:text-cyber-blue hover:border-cyber-blue hover:shadow-[0_0_15px_rgba(0,240,255,0.25)] transition-all duration-300 transform hover:scale-105 cursor-pointer"
                >
                  Reach Out...
                </button>
              </div>
            </div>

            {/* Dynamic scroll downwards indicator */}
            <div className="absolute bottom-6 flex flex-col items-center gap-2">
              <span className="text-[9px] font-mono text-muted tracking-[0.25em]">
                SCROLL
              </span>
              <div className="w-px h-10 bg-stroke overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1/2 bg-cyber-blue rounded-full animate-scroll-down shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
              </div>
            </div>
          </section>

          {/* SECTION 3: ABOUT ME */}
          <section id="about" className="py-24 bg-[#050505] relative z-10 border-t border-stroke/20">
            <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 flex flex-col gap-10">
              {/* About title row */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-px bg-cyber-blue/50" />
                  <span className="text-xs font-mono text-cyber-blue uppercase tracking-widest font-semibold">
                    BIOMETRIC PROFILE
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-display italic text-white tracking-wide">
                  About *Jeeva S*
                </h3>
              </div>

              {/* Grid layout for Profile Picture & Details */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Left side: Interactive Profile Picture with upload capability */}
                <div className="lg:col-span-4 flex justify-center">
                  <ProfilePicture />
                </div>

                {/* Right side: Scrolling responsive glass text */}
                <div className="lg:col-span-8">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="glassmorphism p-6 md:p-10 rounded-3xl border border-white/5 relative overflow-hidden group"
                  >
                    {/* Background lighting flare */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-cyber-blue/5 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />

                    <p className="text-base md:text-lg lg:text-xl font-normal text-white/85 leading-relaxed font-sans text-left tracking-wide space-y-4">
                      I am Jeeva S, a Bachelor of Technology student specializing in Artificial Intelligence and Data Science. I am passionate about building intelligent systems, analyzing complex datasets, and creating scalable web and mobile applications. I enjoy solving real-world problems through AI, data analytics, and modern software development. My goal is to develop innovative digital solutions that create meaningful impact.
                    </p>

                    {/* Meta specifications */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-8 border-t border-white/5 text-xs font-mono text-muted">
                      <div className="flex flex-col gap-1">
                        <span className="text-white/40 uppercase tracking-widest">Target Field</span>
                        <span className="text-white">AI & Data Science</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-white/40 uppercase tracking-widest">Base Hub</span>
                        <span className="text-white">Remote</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-white/40 uppercase tracking-widest">Current Status</span>
                        <span className="text-cyber-cyan animate-pulse font-bold">● ACTIVE</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-white/40 uppercase tracking-widest">Deployment</span>
                        <span className="text-white">Web / Mobile</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: SKILLS */}
          <section id="skills" className="py-20 bg-[#050505] relative z-10">
            <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 flex flex-col gap-10">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-px bg-cyber-purple/50" />
                  <span className="text-xs font-mono text-cyber-purple uppercase tracking-widest font-semibold">
                    CORE CAPABILITIES
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-display italic text-white tracking-wide">
                  Glow *technologies*
                </h3>
              </div>

              {/* Glowing category cards with progress nodes */}
              <SkillGlow categories={skillCategories} />
            </div>
          </section>

          {/* SECTION 5: SELECTED WORKS */}
          <section id="work" className="py-24 bg-[#050505] relative z-10 border-t border-stroke/20">
            <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
              {/* Header section with Framer Motion triggers */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12"
              >
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-px bg-cyber-blue/50" />
                    <span className="text-xs font-mono text-cyber-blue uppercase tracking-widest font-semibold">
                      SELECTED WORK
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-5xl font-display italic text-white tracking-wide leading-tight">
                    Featured *projects*
                  </h3>
                  <p className="text-xs md:text-sm text-muted max-w-md mt-2">
                    A collection of intelligent platforms I've worked on, from predictive analytics pipelines to fully fledged full stack software deployments.
                  </p>
                </div>

                {/* See All button (desktop only) */}
                <button
                  onClick={() => handleNavClick("contact")}
                  className="hidden md:inline-flex items-center gap-2 text-xs font-mono text-white bg-[#0e0e0e] border border-stroke hover:border-cyber-blue hover:text-cyber-blue rounded-full px-5 py-2.5 transition-all duration-300 group cursor-pointer shadow-lg"
                >
                  <span>REQUEST EXPLORATION</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </motion.div>

              {/* Bento Grid with alternating column widths (7/5/5/7 patterns) */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
                {projects.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    onClick={() => setSelectedProject(project)}
                    className={`${project.columnSpanClass} group relative rounded-3xl overflow-hidden bg-surface border border-stroke hover:border-white/20 transition-all duration-500 cursor-pointer overflow-hidden flex flex-col justify-end min-h-[340px] md:min-h-[400px] select-none`}
                  >
                    {/* Project Screenshot background with scale zoom */}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Industrial halftone overlay background */}
                    <div
                      className="absolute inset-0 opacity-15 mix-blend-multiply pointer-events-none"
                      style={{
                        backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
                        backgroundSize: "4px 4px"
                      }}
                    />

                    {/* Dark gradient fade upwards */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-95 transition-opacity duration-300 group-hover:opacity-90" />

                    {/* Dynamic Hover blur veil overlay */}
                    <div className="absolute inset-0 bg-[#050505]/45 opacity-0 group-hover:opacity-100 backdrop-blur-sm transition-all duration-500 flex items-center justify-center">
                      <div className="relative z-10 px-4 py-2 rounded-full border border-cyber-blue/30 bg-[#0a0a0a]/90 flex items-center gap-2 glow-blue scale-90 group-hover:scale-100 transition-transform duration-500">
                        <Sparkles className="w-3.5 h-3.5 text-cyber-blue animate-pulse" />
                        <span className="text-xs font-mono font-medium tracking-widest text-white uppercase">
                          View — <span className="font-display italic text-cyber-cyan tracking-normal text-sm lowercase">{project.title}</span>
                        </span>
                      </div>
                    </div>

                    {/* Card static footer labels */}
                    <div className="relative z-10 p-6 flex flex-col gap-2 group-hover:opacity-0 transition-opacity duration-300 text-left">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2.5 py-0.5 text-[8.5px] font-mono tracking-widest uppercase rounded-full bg-white/5 border border-white/10 text-white/70">
                          {project.category}
                        </span>
                      </div>
                      <h4 className="text-xl md:text-2xl font-display italic text-white leading-tight">
                        {project.title}
                      </h4>
                      <p className="text-xs text-white/50 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 6: SERVICES */}
          <section id="services" className="py-24 bg-[#050505] relative z-10">
            <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 flex flex-col gap-12">
              {/* Header title */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-px bg-cyber-cyan/50" />
                  <span className="text-xs font-mono text-cyber-cyan uppercase tracking-widest font-semibold">
                    Core Solutions
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-display italic text-white tracking-wide">
                  Professional *services*
                </h3>
                <p className="text-xs md:text-sm text-muted max-w-sm mt-1">
                  Engineered digital utilities tailored for data processing, responsive web execution, and structural analytical business pipelines.
                </p>
              </div>

              {/* Service Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, index) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    whileHover={{ y: -5 }}
                    className="group relative rounded-2xl p-6 bg-[#0e0e0e] border border-stroke hover:border-white/10 transition-all duration-300 overflow-hidden flex flex-col justify-between select-none"
                  >
                    {/* Top vertical highlight backing on hover */}
                    <div className="absolute top-0 inset-x-0 h-[1.5px] bg-cyber-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div>
                      {/* Service Icon with halo color backgrounds */}
                      <div className="w-12 h-12 rounded-xl bg-[#141414] border border-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        {getServiceIcon(service.iconName)}
                      </div>

                      {/* Service Title */}
                      <h4 className="text-lg font-display italic text-white mb-2 group-hover:text-cyber-cyan transition-colors duration-200">
                        {service.title}
                      </h4>

                      {/* Service Description */}
                      <p className="text-xs md:text-sm text-muted leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Tiny visual tech anchor corner symbol */}
                    <div className="flex justify-end pt-4">
                      <span className="text-[9px] font-mono text-stroke group-hover:text-cyber-cyan/40 tracking-widest uppercase transition-colors duration-300 select-none">
                        NODE_MAPPED
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 7: TIMELINE (EXPERIENCE & EDUCATION) */}
          <section id="credentials" className="py-24 bg-[#050505] relative z-10 border-t border-stroke/20">
            <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 flex flex-col gap-12">
              <div className="flex flex-col gap-1.5 items-center text-center">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-px bg-cyber-blue/50" />
                  <span className="text-xs font-mono text-cyber-blue uppercase tracking-widest font-semibold">
                    HISTORIC LEDGER
                  </span>
                  <div className="w-8 h-px bg-cyber-blue/50" />
                </div>
                <h3 className="text-3xl md:text-5xl font-display italic text-white tracking-wide leading-tight">
                  Experience & *pathway*
                </h3>
                <p className="text-xs md:text-sm text-muted max-w-md mt-1">
                  A timeline documenting my academic achievements and enterprise developmental milestones.
                </p>
              </div>

              {/* Staggered Dual Timeline */}
              <Timeline experience={experienceTimeline} education={educationTimeline} />
            </div>
          </section>

          {/* SECTION 8: CERTIFICATIONS */}
          <section id="certs" className="py-24 bg-[#050505] relative z-10">
            <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 flex flex-col gap-12">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-px bg-cyber-purple/50" />
                  <span className="text-xs font-mono text-cyber-purple uppercase tracking-widest font-semibold">
                    VERIFIED ACCREDITATIONS
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-display italic text-white tracking-wide">
                  Professional *certifications*
                </h3>
                <p className="text-xs md:text-sm text-muted max-w-sm mt-1">
                  Verified certifications spanning machine learning methodologies, enterprise data modeling, and web/mobile app compilations.
                </p>
              </div>

              {/* Floating Glass Certification list */}
              <Certificates items={certifications} />
            </div>
          </section>

          {/* SECTION 9: EXPLORATIONS (PARALLAX GALLERY) */}
          <section
            id="playground"
            ref={(el) => {
              exploreContainerRef.current = el;
              if (el && !isExploreContainerHydrated) {
                setIsExploreContainerHydrated(true);
              }
            }}
            className="relative min-h-[160vh] bg-[#050505] flex flex-col justify-start overflow-hidden border-t border-stroke/20 py-24 select-none"
          >
            {/* Visual Center Pin Anchor Layer */}
            <div className="sticky top-28 md:top-36 left-0 right-0 z-10 flex flex-col items-center justify-center text-center px-6 pointer-events-none mb-12">
              <span className="text-[10px] sm:text-xs text-cyber-cyan font-mono tracking-[0.25em] uppercase mb-4 pl-1">
                VISUAL PLAYGROUND
              </span>
              <h3 className="text-4xl sm:text-6xl md:text-7xl font-display italic text-white leading-none tracking-tight mb-4">
                Creative *explorations*
              </h3>
              <p className="text-xs sm:text-sm text-muted max-w-md leading-relaxed">
                A selection of digital UI experiments, hardware telemetries, and abstract vector fields designed to benchmark canvas rendering limits.
              </p>
            </div>

            {/* Scrolling Parallax columns */}
            <div className="w-full max-w-5xl mx-auto px-6 md:px-12 grid grid-cols-2 gap-6 md:gap-16 pt-16 relative z-20">
              {/* Column 1 - drifts downwards */}
              <motion.div style={{ y: yColumn1 }} className="flex flex-col gap-6 md:gap-12 text-left">
                {EXPLORATIONS.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedExploration(item)}
                    className="glassmorphism p-4 rounded-2xl border border-white/5 hover:border-cyber-cyan/30 cursor-pointer group transition-all duration-300 flex flex-col gap-3 relative overflow-hidden"
                  >
                    <div className="aspect-square w-full rounded-xl overflow-hidden relative">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover filter brightness-75 group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white group-hover:text-cyber-cyan transition-colors duration-200">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-muted leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Column 2 - drifts upwards */}
              <motion.div style={{ y: yColumn2 }} className="flex flex-col gap-6 md:gap-12 pt-16 md:pt-32 text-left">
                {EXPLORATIONS.slice(3, 6).map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedExploration(item)}
                    className="glassmorphism p-4 rounded-2xl border border-white/5 hover:border-cyber-purple/30 cursor-pointer group transition-all duration-300 flex flex-col gap-3 relative overflow-hidden"
                  >
                    <div className="aspect-square w-full rounded-xl overflow-hidden relative">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover filter brightness-75 group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white group-hover:text-cyber-purple transition-colors duration-200">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-muted leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* SECTION 10: JOURNAL */}
          <section id="journal" className="py-24 bg-[#050505] relative z-10 border-t border-stroke/20">
            <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 flex flex-col gap-12">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-px bg-cyber-purple/50" />
                    <span className="text-xs font-mono text-cyber-purple uppercase tracking-widest font-semibold">
                      KNOWLEDGE BASE
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-display italic text-white tracking-wide">
                    Recent *thoughts*
                  </h3>
                  <p className="text-xs md:text-sm text-muted max-w-sm mt-1">
                    Essays investigating automated intelligence vectors, mobile app efficiency models, and predictive data visualizations.
                  </p>
                </div>

                {/* View All Button */}
                <button
                  onClick={() => handleNavClick("contact")}
                  className="inline-flex items-center gap-2 text-xs font-mono text-white bg-[#0e0e0e] border border-stroke hover:border-cyber-purple hover:text-cyber-purple rounded-full px-5 py-2.5 transition-all duration-300 group cursor-pointer shadow-lg"
                >
                  <span>EXPLORE ENTIRE JOURNAL</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>

              {/* Journal Entries Horizontal Pill lists */}
              <div className="flex flex-col gap-4">
                {journalEntries.map((entry, index) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    onClick={() => handleNavClick("contact")}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 md:p-5 rounded-[24px] sm:rounded-full bg-[#0d0d0d] hover:bg-[#121212] border border-stroke hover:border-white/10 transition-all duration-300 group cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-4 text-left">
                      {/* Entry image rounded bubble */}
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden shrink-0 border border-white/5">
                        <img
                          src={entry.image}
                          alt={entry.title}
                          className="w-full h-full object-cover filter brightness-75 group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[9px] font-mono text-cyber-purple tracking-widest uppercase">
                          {entry.category}
                        </span>
                        <h4 className="text-sm md:text-base font-semibold text-white/90 group-hover:text-white transition-colors duration-200 line-clamp-1">
                          {entry.title}
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6 text-xs font-mono text-muted pl-14 sm:pl-0">
                      <span>{entry.readTime}</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-stroke hidden sm:block" />
                      <span>{entry.date}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 12: CONTACT & FOOTER */}
          <section
            id="contact"
            className="relative pt-24 pb-8 overflow-hidden bg-bg border-t border-stroke/20 select-none flex flex-col justify-between"
          >
            {/* Background HLS streams flipped vertically and heavily shadowed */}
            <BackgroundVideo isFlipped overlayClass="bg-black/65" fadeHeightClass="h-44" />

            <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 flex flex-col gap-16">
              {/* GSAP Continuous loop scrolling marquee */}
              <div className="w-full overflow-hidden border-y border-stroke/40 py-5 bg-[#050505]/45 backdrop-blur-sm select-none">
                <div ref={marqueeRef} className="whitespace-nowrap flex items-center gap-1">
                  {Array.from({ length: 15 }).map((_, i) => (
                    <span
                      key={i}
                      className="text-3xl md:text-5xl font-display italic font-bold tracking-widest text-white/10 uppercase inline-block select-none mx-4"
                    >
                      BUILDING THE FUTURE • DATA ANALYTICS • ARTIFICIAL INTELLIGENCE • FULL STACK DEVELOPMENT •{" "}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contact Form module with feedback nodes */}
              <ContactForm />

              {/* Bottom footer bar info */}
              <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-stroke/40 text-xs text-muted font-mono select-none">
                {/* Available projects indicators */}
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-cyan opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-cyan glow-cyan" />
                  </span>
                  <span className="text-[10px] text-white/85 font-mono uppercase tracking-wider">
                    AVAILABLE FOR PROJECTS // REMOTE & INDIA
                  </span>
                </div>

                {/* Main signature block */}
                <span className="text-center md:text-right text-[10px] tracking-wider text-muted">
                  © 2026 JEEVA S. BUILT WITH ❤️ USING REACT, GSAP, FRAMER MOTION & TAILWIND CSS.
                </span>
              </div>
            </div>
          </section>

          {/* LIGHTBOX FOR EXPLORATION PREVIEW */}
          <AnimatePresence>
            {selectedExploration && (
              <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-6 select-none">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedExploration(null)}
                  className="absolute inset-0 bg-[#050505]/90 backdrop-blur-md cursor-zoom-out"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative max-w-xl w-full glassmorphism p-5 rounded-2xl flex flex-col gap-4 z-10"
                >
                  <img
                    src={selectedExploration.image}
                    alt={selectedExploration.title}
                    className="w-full aspect-square object-cover rounded-lg border border-white/5"
                  />
                  <div>
                    <h4 className="text-base font-semibold text-white">{selectedExploration.title}</h4>
                    <p className="text-xs text-muted leading-relaxed mt-1">{selectedExploration.desc}</p>
                  </div>
                  <button
                    onClick={() => setSelectedExploration(null)}
                    className="w-full py-2.5 text-xs font-semibold uppercase tracking-wider rounded-lg border border-white/10 text-white hover:bg-white/5 cursor-pointer transition-colors duration-300"
                  >
                    CLOSE PREVIEW
                  </button>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* LIGHTBOX FOR BENTO WORK DETAIL */}
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        </>
      )}
    </div>
  );
}
