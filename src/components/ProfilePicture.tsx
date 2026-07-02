import React, { useState, useEffect, useRef } from "react";
import { Camera, Trash2, User, Upload, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ProfilePicture() {
  const [avatar, setAvatar] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load avatar from localStorage on mount
  useEffect(() => {
    try {
      const savedAvatar = localStorage.getItem("jeeva_portfolio_avatar");
      if (savedAvatar) {
        setAvatar(savedAvatar);
      }
    } catch (e) {
      console.error("Failed to load avatar from localStorage:", e);
    }
  }, []);

  // Set avatar helper
  const updateAvatar = (base64String: string) => {
    try {
      localStorage.setItem("jeeva_portfolio_avatar", base64String);
      setAvatar(base64String);
      setError(null);
    } catch (e) {
      console.error("Failed to save avatar to localStorage:", e);
      setError("Storage limit exceeded. Please upload a smaller image.");
    }
  };

  // Handle file select
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  // Process and convert file to base64
  const processFile = (file: File) => {
    // Check if it's an image
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    // Check size - 1.5MB max to fit safely in localStorage
    const maxSize = 1.5 * 1024 * 1024;
    if (file.size > maxSize) {
      setError("Image is too large (max 1.5MB). Please use a smaller file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result && typeof event.target.result === "string") {
        updateAvatar(event.target.result);
      } else {
        setError("Could not read image file.");
      }
    };
    reader.onerror = () => {
      setError("Error reading file.");
    };
    reader.readAsDataURL(file);
  };

  // Remove avatar
  const handleRemove = () => {
    try {
      localStorage.removeItem("jeeva_portfolio_avatar");
      setAvatar(null);
      setError(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (e) {
      console.error("Failed to remove avatar from localStorage:", e);
    }
  };

  // Drag & Drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  // Auto-hide error after 5 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  return (
    <div className="flex flex-col items-center gap-5 w-full max-w-[280px] mx-auto select-none">
      {/* Interactive Avatar Container */}
      <div
        className="relative group cursor-pointer w-48 h-48 md:w-56 md:h-56 rounded-full flex items-center justify-center"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        {/* Animated outer cyber ring */}
        <div
          className={`absolute inset-0 rounded-full border-2 transition-all duration-500 ${
            isDragging
              ? "border-cyber-cyan shadow-[0_0_20px_rgba(0,255,204,0.8)] scale-105"
              : "border-cyber-blue/30 group-hover:border-cyber-cyan/80 group-hover:shadow-[0_0_15px_rgba(0,255,204,0.4)]"
          }`}
        />

        {/* Slow rotating ring accent */}
        <div
          className={`absolute inset-2 rounded-full border border-dashed border-cyber-purple/40 animate-[spin_20s_linear_infinite] group-hover:border-cyber-cyan/30`}
        />

        {/* Inner glow mask container */}
        <div className="absolute inset-4 rounded-full overflow-hidden bg-white/[0.02] border border-white/5 flex items-center justify-center backdrop-blur-sm">
          {avatar ? (
            <img
              src={avatar}
              alt="Jeeva S Profile"
              className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-4">
              {/* Futuristic Cyber Avatar Placeholder */}
              <div className="w-16 h-16 rounded-full bg-cyber-blue/5 border border-cyber-blue/20 flex items-center justify-center mb-1 group-hover:bg-cyber-cyan/10 group-hover:border-cyber-cyan/30 transition-all duration-500">
                <User className="w-8 h-8 text-cyber-blue group-hover:text-cyber-cyan transition-colors duration-500" />
              </div>
              <span className="text-[10px] font-mono tracking-wider text-cyber-blue group-hover:text-cyber-cyan uppercase">
                JS // PROFILE
              </span>
            </div>
          )}

          {/* Hover interactive overlay */}
          <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-2 transition-opacity duration-300">
            <Camera className="w-6 h-6 text-cyber-cyan animate-pulse" />
            <span className="text-[11px] font-mono text-cyber-cyan uppercase tracking-widest font-semibold text-center px-4">
              Upload Photo
            </span>
            <span className="text-[8px] font-mono text-muted text-center px-4">
              Drag & Drop or Click
            </span>
          </div>
        </div>

        {/* Active glowing corner nodes */}
        <div className="absolute top-2 left-2 w-1.5 h-1.5 bg-cyber-blue rounded-full animate-ping" />
        <div className="absolute bottom-2 right-2 w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-ping [animation-delay:1s]" />
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Controls & Feedback */}
      <div className="h-10 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              className="flex items-center gap-1.5 text-rose-500 text-[11px] font-mono"
            >
              <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{error}</span>
            </motion.div>
          ) : (
            <motion.span
              key="status"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              className="text-[10px] font-mono text-muted tracking-wide"
            >
              PNG, JPG OR WEBP up to 1.5MB
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
