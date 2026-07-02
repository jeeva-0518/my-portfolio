/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, JournalEntry, TimelineNode, SkillCategory, Certification, Service, Stat } from "./types";

export const projects: Project[] = [
  {
    id: "smart-resume-analyzer",
    title: "Smart Resume Analyzer",
    category: "AI & Data Science",
    description: "An AI-powered system designed to analyze resumes against job descriptions, extracting skills, predicting fit percentage, and suggesting improvements.",
    longDescription: "The Smart Resume Analyzer processes uploaded PDF/Word resumes, extracts key skills and experiences using advanced NLP models, and compares them with target job descriptions. It scores alignment, lists missing keywords, identifies relevant certificates, and generates feedback on resume formatting and content. Real-time insights are delivered through interactive, responsive dashboards, making recruiting and application processes streamlined and intelligent.",
    tech: ["Python", "NLTK", "Flask", "React", "Tailwind CSS", "PDFMiner"],
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com",
    liveUrl: "https://demo.com",
    aspectRatioClass: "aspect-video",
    columnSpanClass: "md:col-span-7"
  },
  {
    id: "student-performance-analyzer",
    title: "Student Performance Analyzer",
    category: "Data Analytics",
    description: "A comprehensive analytical tool that leverages machine learning models to analyze students' historic marks, attendance, and study habits to predict scores.",
    longDescription: "This predictive analytics dashboard helps educators identify students who might need early intervention. It parses diverse indicators like continuous assessment scores, platform usage, attendance, and external socio-demographic indicators. Using Random Forests and Gradient Boosters, it estimates final grades and classifies risk levels. Educational institutions can leverage its interactive Tableau-like charts and automated alerts to drive academic support and retention.",
    tech: ["Python", "Pandas", "Scikit-Learn", "React", "Recharts", "Flask"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com",
    liveUrl: "https://demo.com",
    aspectRatioClass: "aspect-square",
    columnSpanClass: "md:col-span-5"
  },
  {
    id: "urban-heat-mitigation",
    title: "Urban Heat Mitigation with AI",
    category: "AI & Machine Learning",
    description: "Geospatial analysis and green cover routing using deep learning to identify urban heat islands and propose optimal locations for tree planting.",
    longDescription: "An environmental AI project that processes multi-spectral satellite imagery to measure land surface temperature (LST) and normalized difference vegetation index (NDVI). By training Convolutional Neural Networks, the platform models urban microclimates and highlights extreme heat corridors in concrete jungles. It recommends optimized tree-planting grids and cool-roof materials to actively drop neighborhood temperatures, demonstrating a real-world merger of data science with climate tech.",
    tech: ["Python", "TensorFlow", "Google Earth Engine", "GDAL", "React"],
    image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com",
    liveUrl: "https://demo.com",
    aspectRatioClass: "aspect-square",
    columnSpanClass: "md:col-span-5"
  },
  {
    id: "ai-chatbot",
    title: "AI Chatbot",
    category: "Full Stack AI",
    description: "A fast, smart, context-aware chatbot powered by state-of-the-art Large Language Models, featuring instant responses, code highlighting, and persistent histories.",
    longDescription: "A feature-rich conversational environment supporting custom prompts, file attachments, and systemic instruction profiles. Built on a fast Node/Express backend that proxies requests to LLMs, it ensures keys remain fully secured server-side. Users benefit from markdown rendering, dynamic latex equations, syntactical code-block styling, and a beautiful cyberpunk glassmorphism terminal interface designed for 60fps responsive navigation.",
    tech: ["React", "Express.js", "@google/genai", "Tailwind CSS", "MongoDB"],
    image: "https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com",
    liveUrl: "https://demo.com",
    aspectRatioClass: "aspect-video",
    columnSpanClass: "md:col-span-7"
  },
  {
    id: "weather-prediction-system",
    title: "Weather Prediction System",
    category: "Machine Learning",
    description: "Time-series forecasting utilizing neural networks to model temperature, humidity, and barometric pressure trends with high statistical accuracy.",
    longDescription: "An advanced machine learning framework focused on predicting local weather indicators up to 14 days in advance. It ingests automated IoT meteorological sensor logs and trains Long Short-Term Memory (LSTM) recurring networks. The platform displays dynamic scatter plots, confidence intervals, wind vector maps, and historical deviation gauges, offering clear, clean visual explanations for multi-variate correlations.",
    tech: ["Python", "NumPy", "Keras", "XGBoost", "Tailwind CSS", "D3.js"],
    image: "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com",
    liveUrl: "https://demo.com",
    aspectRatioClass: "aspect-video",
    columnSpanClass: "md:col-span-6"
  },
  {
    id: "portfolio-website",
    title: "Cybernetic Portfolio Website",
    category: "Full Stack UI",
    description: "An award-winning, highly immersive portfolio showcasing skills in 3D, WebGL canvas layouts, custom scroll animations, and interactive particle fields.",
    longDescription: "The exact high-end, cinematic portfolio platform you are navigating right now. It blends modern React components with custom HTML5 vector particle generators, smooth interactive physics, custom HLS streaming videospheres, and precise GSAP / Framer Motion orchestration. It achieves optimal load speeds and responsiveness on mobile screens while deploying an immersive neon-glowing cyberpunk user interface.",
    tech: ["React", "Vite", "Tailwind CSS", "GSAP", "motion/react", "hls.js"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com",
    liveUrl: "https://demo.com",
    aspectRatioClass: "aspect-video",
    columnSpanClass: "md:col-span-6"
  }
];

export const journalEntries: JournalEntry[] = [
  {
    id: "journal-1",
    title: "The Future of Analytics in the Era of Generative AI",
    readTime: "5 min read",
    date: "Jun 28, 2026",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=80",
    category: "Data Science"
  },
  {
    id: "journal-2",
    title: "Building High-Performance Web Apps with React 19 & GSAP",
    readTime: "7 min read",
    date: "Jun 15, 2026",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=500&q=80",
    category: "Web Development"
  },
  {
    id: "journal-3",
    title: "Mitigating Urban Heat Islands: A Deep Learning Approach",
    readTime: "12 min read",
    date: "May 22, 2026",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=500&q=80",
    category: "Machine Learning"
  },
  {
    id: "journal-4",
    title: "Why Flutter Remains the Ultimate Toolkit for Cross-Platform Apps",
    readTime: "6 min read",
    date: "May 08, 2026",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=500&q=80",
    category: "Mobile Apps"
  }
];

export const experienceTimeline: TimelineNode[] = [
  {
    id: "exp-1",
    title: "Data Analyst",
    subtitle: "Enterprise Intelligence & Visualization Projects",
    date: "2024 - Present",
    description: "Designing end-to-end analytical suites to extract business insights and automate reporting flows.",
    highlights: [
      "Designed and automated complex power dashboards tracking enterprise KPIs for operations and revenue analysis.",
      "Engineered automated ETL data pipelines in SQL and Excel, cutting diagnostic reporting overhead by 40%.",
      "Crafted rigorous statistical correlation models to parse market shifts and seasonal fluctuations."
    ]
  },
  {
    id: "exp-2",
    title: "Full Stack Developer",
    subtitle: "Web & Mobile Platforms",
    date: "2023 - Present",
    description: "Building production-ready systems from pixel-perfect client portals to high-efficiency backend services.",
    highlights: [
      "Developed modular RESTful APIs using Express.js and structured query architectures with robust MySQL schemas.",
      "Engineered clean state-management architectures in React, producing high-fidelity web experiences.",
      "Constructed and published secure cross-platform mobile apps in Flutter, focusing on performance and material designs."
    ]
  }
];

export const educationTimeline: TimelineNode[] = [
  {
    id: "edu-1",
    title: "Bachelor of Technology (B.Tech)",
    subtitle: "Artificial Intelligence and Data Science",
    date: "2023 - 2027 (Expected)",
    description: "Specialized undergraduate engineering degree focused on machine learning algorithms, database theory, predictive statistical analytics, and neural systems.",
    highlights: [
      "Rigorous coursework in Data Structures, Probability & Statistics, Deep Learning, and Distributed Cloud Computing.",
      "Undergraduate research project lead targeting urban heat islands using CNN land classification models."
    ]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", level: 92, color: "from-[#00f0ff] to-[#4e85bf]" },
      { name: "Java", level: 85, color: "from-[#bd00ff] to-[#ff007c]" }
    ]
  },
  {
    title: "Frontend Frameworks",
    skills: [
      { name: "React / React Native", level: 93, color: "from-[#00f0ff] to-[#00ffcc]" },
      { name: "HTML5 / CSS3", level: 95, color: "from-[#4e85bf] to-[#89aacc]" },
      { name: "Tailwind CSS / Bootstrap", level: 95, color: "from-[#00ffcc] to-[#bd00ff]" }
    ]
  },
  {
    title: "Backend & Databases",
    skills: [
      { name: "Node.js / Express.js", level: 88, color: "from-[#bd00ff] to-[#00f0ff]" },
      { name: "MySQL / Relational DBs", level: 85, color: "from-[#00f0ff] to-[#4e85bf]" },
      { name: "MongoDB / NoSQL", level: 82, color: "from-[#00ffcc] to-[#bd00ff]" }
    ]
  },
  {
    title: "Mobile Development",
    skills: [
      { name: "Flutter", level: 88, color: "from-[#00f0ff] to-[#bd00ff]" }
    ]
  },
  {
    title: "Data Analytics",
    skills: [
      { name: "Power BI", level: 90, color: "from-[#bd00ff] to-[#ff007c]" },
      { name: "Excel (VBA & Pivot)", level: 92, color: "from-[#4e85bf] to-[#00ffcc]" },
      { name: "SQL (Advanced Queries)", level: 89, color: "from-[#00f0ff] to-[#bd00ff]" },
      { name: "Tableau", level: 84, color: "from-[#00ffcc] to-[#4e85bf]" }
    ]
  },
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "Machine Learning (Scikit)", level: 88, color: "from-[#00ffcc] to-[#bd00ff]" },
      { name: "Deep Learning (TensorFlow)", level: 83, color: "from-[#00f0ff] to-[#ff007c]" },
      { name: "Data Visualization (Pandas, D3)", level: 91, color: "from-[#bd00ff] to-[#00ffcc]" }
    ]
  },
  {
    title: "Developer Tools",
    skills: [
      { name: "Git / GitHub", level: 92, color: "from-[#00f0ff] to-[#89aacc]" },
      { name: "VS Code / Figma", level: 90, color: "from-[#bd00ff] to-[#00f0ff]" },
      { name: "Postman / APIs", level: 86, color: "from-[#00ffcc] to-[#4e85bf]" }
    ]
  }
];

export const certifications: Certification[] = [
  {
    id: "cert-1",
    title: "Advanced Python Programming",
    issuer: "Google / Coursera",
    date: "Oct 2024",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=500&q=80",
    color: "rgba(0, 240, 255, 0.4)"
  },
  {
    id: "cert-2",
    title: "Java Developer Associate",
    issuer: "Oracle Academy",
    date: "Dec 2024",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=500&q=80",
    color: "rgba(189, 0, 255, 0.4)"
  },
  {
    id: "cert-3",
    title: "Google Data Analytics Certificate",
    issuer: "Google Careers",
    date: "Mar 2025",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=80",
    color: "rgba(0, 255, 204, 0.4)"
  },
  {
    id: "cert-4",
    title: "Machine Learning Specialization",
    issuer: "DeepLearning.AI",
    date: "May 2025",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=500&q=80",
    color: "rgba(137, 170, 204, 0.4)"
  },
  {
    id: "cert-5",
    title: "Full Stack Web Developer Nanodegree",
    issuer: "Udacity",
    date: "Nov 2025",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=500&q=80",
    color: "rgba(78, 133, 191, 0.4)"
  },
  {
    id: "cert-6",
    title: "Mobile App Development with Flutter",
    issuer: "App Brewery",
    date: "Feb 2026",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=500&q=80",
    color: "rgba(0, 240, 255, 0.4)"
  }
];

export const services: Service[] = [
  {
    id: "serv-1",
    title: "Data Analytics",
    description: "Extracting critical trends, defining correlations, and compiling clean, actionable metrics from cluttered business systems.",
    iconName: "BarChart3",
    gradient: "from-cyber-blue to-[#4e85bf]"
  },
  {
    id: "serv-2",
    title: "Business Intelligence",
    description: "Translating multi-faceted telemetry data into high-leverage strategic reports to enhance executive choice speeds.",
    iconName: "TrendingUp",
    gradient: "from-cyber-purple to-[#ff007c]"
  },
  {
    id: "serv-3",
    title: "Dashboard Development",
    description: "Structuring fast, interactive, client-ready monitoring panels utilizing industry-standard Tableau and Power BI software.",
    iconName: "LineChart",
    gradient: "from-[#00ffcc] to-cyber-blue"
  },
  {
    id: "serv-4",
    title: "Frontend Development",
    description: "Creating highly expressive, responsive, responsive web layers featuring rich CSS custom architectures and clean React components.",
    iconName: "Layout",
    gradient: "from-cyber-blue to-[#89aacc]"
  },
  {
    id: "serv-5",
    title: "Backend Development",
    description: "Writing secure microservices, proxy API systems, JWT user authorizations, and robust relational MySQL schemas.",
    iconName: "Database",
    gradient: "from-cyber-purple to-cyber-blue"
  },
  {
    id: "serv-6",
    title: "Full Stack Development",
    description: "Stitching client portals seamlessly with persistent databases, serving modular full-scale software from concept to container.",
    iconName: "Cpu",
    gradient: "from-[#00ffcc] to-cyber-purple"
  },
  {
    id: "serv-7",
    title: "AI & ML Solutions",
    description: "Implementing predictive regressions, time-series forecasting, custom natural language parsing, and CNN classification systems.",
    iconName: "BrainCircuit",
    gradient: "from-[#ff007c] to-cyber-purple"
  },
  {
    id: "serv-8",
    title: "Flutter App Development",
    description: "Compiling native, high-performance mobile binaries for both Android and iOS targets from a single elegant codebase.",
    iconName: "Smartphone",
    gradient: "from-cyber-blue to-[#00ffcc]"
  },
  {
    id: "serv-9",
    title: "Web App Development",
    description: "Constructing progressive, fluid single-page web applications utilizing robust modern frameworks and Vite bundlers.",
    iconName: "Globe",
    gradient: "from-[#89aacc] to-[#4e85bf]"
  }
];

export const stats: Stat[] = [
  { id: "stat-1", value: "20", label: "Projects Completed", suffix: "+" },
  { id: "stat-2", value: "15", label: "Technologies", suffix: "+" },
  { id: "stat-3", value: "6", label: "Programming Languages", suffix: "+" },
  { id: "stat-4", value: "3", label: "Years Learning", suffix: "+" },
  { id: "stat-5", value: "100", label: "Happy Clients", suffix: "%" }
];
