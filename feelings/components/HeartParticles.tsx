"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type ParticleSpec = {
  id: string;
  emoji: string;
  size: number;
  left: string;
  top: string;
  delay: number;
  duration: number;
  yOffset: number; // Simple vertical movement only
};

// Reduced particle count for optimal performance (6 particles max)
const PARTICLES: ParticleSpec[] = [
  { id: "h1", emoji: "❤️", size: 24, left: "15%", top: "20%", delay: 0, duration: 8, yOffset: -60 },
  { id: "h2", emoji: "💖", size: 28, left: "35%", top: "50%", delay: 1.5, duration: 10, yOffset: -80 },
  { id: "h3", emoji: "💗", size: 22, left: "65%", top: "30%", delay: 2.5, duration: 9, yOffset: -70 },
  { id: "h4", emoji: "♥", size: 20, left: "80%", top: "60%", delay: 1, duration: 11, yOffset: -65 },
  { id: "h5", emoji: "💕", size: 18, left: "25%", top: "75%", delay: 3, duration: 8.5, yOffset: -55 },
  { id: "h6", emoji: "✨", size: 16, left: "55%", top: "15%", delay: 2, duration: 9.5, yOffset: -50 },
];

export default function HeartParticles() {
  const reduce = useReducedMotion();
  const [accentColor, setAccentColor] = useState("#e11d48");

  useEffect(() => {
    const updateColor = () => {
      const root = document.documentElement;
      const computedStyle = getComputedStyle(root);
      const accent = computedStyle.getPropertyValue("--accent").trim();
      if (accent) {
        setAccentColor(accent);
      }
    };

    updateColor();
    
    const observer = new MutationObserver(updateColor);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  if (reduce) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ 
        zIndex: 5,
        transform: "translate3d(0, 0, 0)", // Force GPU layer
        willChange: "transform",
      }}
    >
      {PARTICLES.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{ 
            opacity: 0,
            y: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: [0, 0.6, 0.6, 0], // Simple fade in/out
            y: [0, particle.yOffset, particle.yOffset, 0], // Simple vertical float
            scale: [0.8, 1, 1, 0.8], // Subtle scale
          }}
          transition={{
            repeat: Infinity,
            duration: particle.duration,
            delay: particle.delay,
            ease: "easeInOut",
            times: [0, 0.2, 0.8, 1], // Quick fade in, hold, fade out
          }}
          style={{
            position: "absolute",
            left: particle.left,
            top: particle.top,
            fontSize: particle.size,
            color: accentColor,
            // GPU-accelerated properties only - no expensive filters
            transform: "translate3d(0, 0, 0)",
            willChange: "transform, opacity",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            perspective: 1000,
            // No filters - they're expensive and cause performance issues
          }}
          className="pointer-events-none select-none"
        >
          {particle.emoji}
        </motion.div>
      ))}
    </div>
  );
}
