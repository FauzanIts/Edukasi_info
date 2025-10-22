"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface SimpleMedicalBackgroundProps {
  className?: string;
  children?: React.ReactNode;
  variant?: "subtle" | "moderate" | "prominent";
}

// Simple medical background for other pages
export function SimpleMedicalBackground({ 
  className = "", 
  children, 
  variant = "subtle" 
}: SimpleMedicalBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: MedicalParticle[] = [];

    class MedicalParticle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      color: string;
      type: "cell" | "molecule" | "vitamin";
      pulsePhase: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.type = ["cell", "molecule", "vitamin"][Math.floor(Math.random() * 3)] as "cell" | "molecule" | "vitamin";
        
        // Size based on variant and type
        const baseSize = variant === "subtle" ? 1 : variant === "moderate" ? 1.5 : 2;
        this.size = Math.random() * baseSize + (this.type === "cell" ? 2 : this.type === "molecule" ? 1.5 : 1);
        
        this.speedX = (Math.random() - 0.5) * (variant === "subtle" ? 0.3 : variant === "moderate" ? 0.5 : 0.7);
        this.speedY = (Math.random() - 0.5) * (variant === "subtle" ? 0.3 : variant === "moderate" ? 0.5 : 0.7);
        this.opacity = Math.random() * (variant === "subtle" ? 0.2 : variant === "moderate" ? 0.3 : 0.4) + 0.1;
        this.pulsePhase = Math.random() * Math.PI * 2;
        
        // Colors based on type
        if (this.type === "cell") {
          this.color = Math.random() > 0.5 ? "#10B981" : "#3B82F6"; // Green or Blue
        } else if (this.type === "molecule") {
          this.color = Math.random() > 0.5 ? "#EF4444" : "#F59E0B"; // Red or Orange
        } else {
          this.color = Math.random() > 0.5 ? "#8B5CF6" : "#EC4899"; // Purple or Pink
        }
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.pulsePhase += 0.02;

        if (this.x > canvas.width + this.size) this.x = -this.size;
        else if (this.x < -this.size) this.x = canvas.width + this.size;

        if (this.y > canvas.height + this.size) this.y = -this.size;
        else if (this.y < -this.size) this.y = canvas.height + this.size;
      }

      draw() {
        const pulseOpacity = this.opacity * (0.8 + Math.sin(this.pulsePhase) * 0.2);
        ctx!.globalAlpha = pulseOpacity;
        ctx!.fillStyle = this.color;

        if (this.type === "cell") {
          // Draw simple cell
          ctx!.beginPath();
          ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx!.fill();
          
          // Small nucleus
          ctx!.globalAlpha = pulseOpacity * 1.5;
          ctx!.beginPath();
          ctx!.arc(this.x, this.y, this.size * 0.3, 0, Math.PI * 2);
          ctx!.fill();
        } else if (this.type === "molecule") {
          // Draw simple molecule
          ctx!.beginPath();
          ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx!.fill();
          
          // Small orbiting atoms
          ctx!.globalAlpha = pulseOpacity * 0.7;
          for (let i = 0; i < 2; i++) {
            const angle = this.pulsePhase + (Math.PI * i);
            const x = this.x + Math.cos(angle) * this.size * 2;
            const y = this.y + Math.sin(angle) * this.size * 2;
            ctx!.beginPath();
            ctx!.arc(x, y, this.size * 0.5, 0, Math.PI * 2);
            ctx!.fill();
          }
        } else {
          // Draw vitamin/nutrient
          ctx!.beginPath();
          ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx!.fill();
          
          // Glow effect
          const gradient = ctx!.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2);
          gradient.addColorStop(0, this.color + "40");
          gradient.addColorStop(1, "transparent");
          ctx!.globalAlpha = pulseOpacity * 0.3;
          ctx!.fillStyle = gradient;
          ctx!.beginPath();
          ctx!.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
          ctx!.fill();
        }
      }
    }

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = [];
      
      const particleCount = variant === "subtle" ? 30 : variant === "moderate" ? 50 : 70;
      for (let i = 0; i < particleCount; i++) {
        particles.push(new MedicalParticle());
      }
    };

    const animate = () => {
      ctx!.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      animationId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      init();
    };

    init();
    animate();

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, [variant]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 1 }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

// Medical pattern overlay for pages
interface MedicalPatternProps {
  className?: string;
  children?: React.ReactNode;
  intensity?: "light" | "medium" | "strong";
}

export function MedicalPattern({ 
  className = "", 
  children, 
  intensity = "light" 
}: MedicalPatternProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${
        intensity === "light" 
          ? "from-green-50/10 via-blue-50/5 to-emerald-50/10 dark:from-green-900/5 dark:via-blue-900/3 dark:to-emerald-900/5"
          : intensity === "medium"
          ? "from-green-50/20 via-blue-50/10 to-emerald-50/20 dark:from-green-900/10 dark:via-blue-900/5 dark:to-emerald-900/10"
          : "from-green-50/30 via-blue-50/15 to-emerald-50/30 dark:from-green-900/15 dark:via-blue-900/8 dark:to-emerald-900/15"
      }`} style={{ zIndex: 1 }} />
      
      {/* Subtle medical pattern */}
      <div className="absolute inset-0 opacity-5" style={{ zIndex: 2 }}>
        {Array.from({ length: intensity === "light" ? 20 : intensity === "medium" ? 30 : 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-gray-400 dark:text-gray-600"
            style={{
              left: `${(i * 7) % 100}%`,
              top: `${(i * 13) % 100}%`,
              fontSize: "16px",
            }}
            animate={{
              opacity: [0.02, 0.08, 0.02],
              scale: [0.8, 1.1, 0.8],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            {["⚕", "💊", "💉", "🩺", "❤️", "🧬"][i % 6]}
          </motion.div>
        ))}
      </div>
      
      {/* Floating medical elements */}
      <div className="absolute inset-0" style={{ zIndex: 3 }}>
        {Array.from({ length: intensity === "light" ? 5 : intensity === "medium" ? 8 : 12 }).map((_, i) => {
          const size = Math.random() * 4 + 2;
          const duration = 6 + Math.random() * 6;
          const delay = Math.random() * 3;
          const colors = ["#10B981", "#3B82F6", "#F59E0B", "#EF4444", "#8B5CF6"];
          const color = colors[i % colors.length];
          
          return (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: `radial-gradient(circle, ${color}30, transparent)`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, Math.random() * 20 - 10, 0],
                opacity: [0.1, 0.4, 0.1],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay,
              }}
            />
          );
        })}
      </div>
      
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}