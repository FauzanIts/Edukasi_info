"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface AnimatedBackgroundProps {
  className?: string;
  children?: React.ReactNode;
}

// Medical-themed animated background with cells and molecules
export function AnimatedBackground({ className = "", children }: AnimatedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let cells: Cell[] = [];
    let molecules: Molecule[] = [];

    class Cell {
      x: number;
      y: number;
      radius: number;
      nucleusRadius: number;
      speedX: number;
      speedY: number;
      rotation: number;
      rotationSpeed: number;
      color: string;
      nucleusColor: string;

      constructor() {
        this.radius = Math.random() * 25 + 15;
        this.nucleusRadius = this.radius * 0.4;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.speedX = Math.random() * 0.8 - 0.4;
        this.speedY = Math.random() * 0.8 - 0.4;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = Math.random() * 0.02 - 0.01;
        this.color = Math.random() > 0.5 ? "#10B981" : "#3B82F6"; // Green or Blue (medical colors)
        this.nucleusColor = Math.random() > 0.5 ? "#059669" : "#2563EB";
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        if (this.x > canvas.width + this.radius) this.x = -this.radius;
        else if (this.x < -this.radius) this.x = canvas.width + this.radius;

        if (this.y > canvas.height + this.radius) this.y = -this.radius;
        else if (this.y < -this.radius) this.y = canvas.height + this.radius;
      }

      draw() {
        ctx!.save();
        ctx!.translate(this.x, this.y);
        ctx!.rotate(this.rotation);

        // Cell membrane
        ctx!.globalAlpha = 0.3;
        ctx!.fillStyle = this.color;
        ctx!.beginPath();
        ctx!.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx!.fill();

        // Cell nucleus
        ctx!.globalAlpha = 0.6;
        ctx!.fillStyle = this.nucleusColor;
        ctx!.beginPath();
        ctx!.arc(0, 0, this.nucleusRadius, 0, Math.PI * 2);
        ctx!.fill();

        // Organelles
        ctx!.globalAlpha = 0.4;
        for (let i = 0; i < 3; i++) {
          const angle = (Math.PI * 2 / 3) * i;
          const x = Math.cos(angle) * this.radius * 0.6;
          const y = Math.sin(angle) * this.radius * 0.6;
          ctx!.beginPath();
          ctx!.arc(x, y, this.radius * 0.15, 0, Math.PI * 2);
          ctx!.fill();
        }

        ctx!.restore();
      }
    }

    class Molecule {
      x: number;
      y: number;
      atoms: { x: number; y: number; radius: number; color: string }[];
      speedX: number;
      speedY: number;
      rotation: number;
      rotationSpeed: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = Math.random() * 0.03 - 0.015;
        
        // Create molecule structure
        this.atoms = [];
        const atomCount = Math.floor(Math.random() * 3) + 2; // 2-4 atoms
        for (let i = 0; i < atomCount; i++) {
          this.atoms.push({
            x: Math.cos((Math.PI * 2 / atomCount) * i) * 20,
            y: Math.sin((Math.PI * 2 / atomCount) * i) * 20,
            radius: Math.random() * 4 + 3,
            color: Math.random() > 0.5 ? "#EF4444" : "#F59E0B" // Red or Orange (energy colors)
          });
        }
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        if (this.x > canvas.width + 30) this.x = -30;
        else if (this.x < -30) this.x = canvas.width + 30;

        if (this.y > canvas.height + 30) this.y = -30;
        else if (this.y < -30) this.y = canvas.height + 30;
      }

      draw() {
        ctx!.save();
        ctx!.translate(this.x, this.y);
        ctx!.rotate(this.rotation);

        // Draw bonds
        ctx!.globalAlpha = 0.3;
        ctx!.strokeStyle = "#6B7280";
        ctx!.lineWidth = 1;
        for (let i = 0; i < this.atoms.length; i++) {
          for (let j = i + 1; j < this.atoms.length; j++) {
            ctx!.beginPath();
            ctx!.moveTo(this.atoms[i].x, this.atoms[i].y);
            ctx!.lineTo(this.atoms[j].x, this.atoms[j].y);
            ctx!.stroke();
          }
        }

        // Draw atoms
        this.atoms.forEach(atom => {
          ctx!.globalAlpha = 0.6;
          ctx!.fillStyle = atom.color;
          ctx!.beginPath();
          ctx!.arc(atom.x, atom.y, atom.radius, 0, Math.PI * 2);
          ctx!.fill();
        });

        ctx!.restore();
      }
    }

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      cells = [];
      molecules = [];
      
      // Create cells
      const cellCount = Math.min(8, Math.floor((canvas.width * canvas.height) / 50000));
      for (let i = 0; i < cellCount; i++) {
        cells.push(new Cell());
      }
      
      // Create molecules
      const moleculeCount = Math.min(15, Math.floor((canvas.width * canvas.height) / 20000));
      for (let i = 0; i < moleculeCount; i++) {
        molecules.push(new Molecule());
      }
    };

    const animate = () => {
      ctx!.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw cells
      cells.forEach(cell => {
        cell.update();
        cell.draw();
      });

      // Update and draw molecules
      molecules.forEach(molecule => {
        molecule.update();
        molecule.draw();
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
  }, []);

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

// Medical-themed wave background with DNA helix and medical symbols
export function WaveBackground({ className = "", children }: AnimatedBackgroundProps) {
  const { scrollYProgress } = useScroll();
  const parallaxY1 = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const parallaxY2 = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const parallaxY3 = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Medical-themed animated background */}
      <div className="absolute inset-0 overflow-hidden" style={{ zIndex: 1 }}>
        {/* Background gradient with medical colors */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-50/20 via-blue-50/15 to-emerald-50/20 dark:from-green-900/15 dark:from-blue-900/10 dark:to-emerald-900/15" />
        
        {/* DNA Helix animation - Slowest layer */}
        <motion.div
          className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-green-200/25 to-transparent dark:from-green-800/25"
          style={{ y: parallaxY1 }}
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* DNA strand pattern */}
          <div className="absolute inset-0 opacity-20">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-8 bg-green-600 rounded-full"
                style={{
                  left: `${(i * 5) % 100}%`,
                  top: `${Math.sin(i * 0.5) * 20 + 50}%`,
                }}
                animate={{
                  scaleY: [1, 1.5, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              />
            ))}
          </div>
        </motion.div>
        
        {/* Medical cross pattern - Medium layer */}
        <motion.div
          className="absolute bottom-0 left-0 w-full h-36 bg-gradient-to-t from-blue-200/20 to-transparent dark:from-blue-800/20"
          style={{ y: parallaxY2 }}
          animate={{
            y: [0, -25, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          {/* Medical crosses */}
          <div className="absolute inset-0 opacity-15">
            {Array.from({ length: 15 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-blue-600"
                style={{
                  left: `${(i * 7) % 100}%`,
                  top: `${Math.cos(i * 0.3) * 30 + 60}%`,
                  fontSize: "20px",
                }}
                animate={{
                  rotate: [0, 360],
                  scale: [0.8, 1.2, 0.8],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              >
                ✚
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* Heartbeat pattern - Fastest layer */}
        <motion.div
          className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-red-200/15 to-transparent dark:from-red-800/15"
          style={{ y: parallaxY3 }}
          animate={{
            y: [0, -30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        >
          {/* Heartbeat line */}
          <div className="absolute inset-0 opacity-20">
            <motion.div
              className="absolute w-full h-0.5 bg-red-500 top-1/2"
              animate={{
                scaleX: [0, 1, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </motion.div>
      </div>
      
      {/* Medical floating elements */}
      <div className="absolute inset-0" style={{ zIndex: 2 }}>
        {/* Floating medical symbols */}
        {Array.from({ length: 10 }).map((_, i) => {
          const symbols = ["⚕", "💊", "💉", "🩺", "🏥", "❤️", "🧬", "🔬"];
          const symbol = symbols[i % symbols.length];
          const duration = 6 + Math.random() * 8;
          const delay = Math.random() * 4;
          
          return (
            <motion.div
              key={i}
              className="absolute text-2xl opacity-30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -60, 0],
                x: [0, Math.random() * 40 - 20, 0],
                opacity: [0.1, 0.5, 0.1],
                rotate: [0, Math.random() * 180 - 90, 0],
              }}
              transition={{
                duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay,
              }}
            >
              {symbol}
            </motion.div>
          );
        })}
      </div>
      
      {/* Floating vitamins and nutrients */}
      <div className="absolute inset-0" style={{ zIndex: 2 }}>
        {Array.from({ length: 8 }).map((_, i) => {
          const size = Math.random() * 8 + 4;
          const duration = 5 + Math.random() * 7;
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
                background: `radial-gradient(circle, ${color}40, transparent)`,
              }}
              animate={{
                y: [0, -40, 0],
                x: [0, Math.random() * 20 - 10, 0],
                opacity: [0.2, 0.6, 0.2],
                scale: [1, 1.3, 1],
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

// Parallax section component
interface ParallaxSectionProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

export function ParallaxSection({ children, className = "", speed = 0.5 }: ParallaxSectionProps) {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", `${speed * 100}%`]);

  return (
    <motion.div
      className={className}
      style={{ y }}
    >
      {children}
    </motion.div>
  );
}