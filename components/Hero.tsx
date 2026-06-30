"use client";

import { motion } from "framer-motion";
import CountdownTimer from "./CountdownTimer";
import { useEffect, useRef } from "react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
    }> = [];

    const particleCount = 80;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    let animationId: number;

    function animate() {
      if (!ctx || !canvas) return;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(198, 255, 61, ${p.alpha})`;
        ctx.fill();
      });

      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(198, 255, 61, ${0.03 * (1 - distance / 150)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      
      animationId = requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    
    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <section style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
      padding: "8rem 0 5rem",
    }}>
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Animated gradient orbs */}
      <motion.div
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          top: "10%",
          left: "10%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(198,255,61,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <motion.div
        animate={{
          x: [0, -30, 20, 0],
          y: [0, 30, -20, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          bottom: "20%",
          right: "10%",
          width: 350,
          height: 350,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(123,92,255,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Floating accent orb */}
      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(198,255,61,0.04) 0%, transparent 60%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Grid overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity: 0.02,
        backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        zIndex: 0,
      }} />

      <div className="container" style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Badge */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="tag"
            style={{ margin: "0 auto 2rem" }}
          >
            <span style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#c6ff3d",
              display: "inline-block",
              animation: "pulse 2s infinite",
            }} />
            🚀 Presale Live — Solana Network
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{
              fontSize: "clamp(3rem, 8vw, 6.5rem)",
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: "-0.04em",
              marginBottom: "1.5rem",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            The next
            <br />
            <span style={{
              background: "linear-gradient(135deg, #c6ff3d 0%, #a8e800 40%, #c6ff3d 70%, #8bd400 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              backgroundSize: "200% 200%",
              animation: "gradientShift 3s ease-in-out infinite",
            }}>
              100x Solana
            </span>
            <br />
            meme coin
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            style={{
              fontSize: "1.15rem",
              color: "rgba(255,255,255,0.5)",
              maxWidth: 520,
              margin: "0 auto 2.5rem",
              lineHeight: 1.8,
              fontWeight: 300,
            }}
          >
            $RKT is community-first, fairly launched, and built for holders who move early.
            <br />
            <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "1rem" }}>
              No VCs. No team dumps. Just rocket fuel.
            </span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "4rem" }}
          >
            <motion.a
              href="#how-to-buy"
              whileHover={{ scale: 1.05, boxShadow: "0 0 80px rgba(198,255,61,0.4)" }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: "linear-gradient(135deg, #c6ff3d, #a8e800)",
                color: "#080810",
                fontWeight: 700,
                fontFamily: "'Space Grotesk', sans-serif",
                padding: "16px 36px",
                borderRadius: "14px",
                textDecoration: "none",
                fontSize: "16px",
                letterSpacing: "-0.01em",
                boxShadow: "0 0 40px rgba(198,255,61,0.2)",
                display: "inline-block",
                transition: "all 0.3s ease",
              }}
            >
              Join Presale →
            </motion.a>
            
            <motion.a
              href="#tokenomics"
              whileHover={{ scale: 1.05, borderColor: "rgba(255,255,255,0.3)" }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: "rgba(255,255,255,0.05)",
                color: "rgba(255,255,255,0.8)",
                fontWeight: 600,
                padding: "16px 32px",
                borderRadius: "14px",
                textDecoration: "none",
                fontSize: "16px",
                border: "1px solid rgba(255,255,255,0.12)",
                display: "inline-block",
                backdropFilter: "blur(10px)",
                transition: "all 0.3s ease",
              }}
            >
              View Tokenomics
            </motion.a>
          </motion.div>

          {/* Countdown Timer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <CountdownTimer />
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            style={{
              display: "flex",
              gap: "0",
              justifyContent: "center",
              marginTop: "4rem",
              borderTop: "1px solid rgba(255,255,255,0.06)",
              paddingTop: "2.5rem",
              flexWrap: "wrap",
            }}
          >
            {[
              { value: "1B", label: "Total Supply", icon: "🪙" },
              { value: "40%", label: "Presale Allocation", icon: "📊" },
              { value: "0%", label: "Team Unlock", icon: "🔒" },
              { value: "⚡", label: "Native Chain", sub: "Solana" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                style={{
                  flex: "1 1 120px",
                  padding: "0 2rem",
                  borderRight: i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none",
                  textAlign: "center",
                  position: "relative",
                }}
              >
                <div style={{ fontSize: "0.8rem", marginBottom: "0.3rem" }}>{stat.icon}</div>
                <div style={{
                  fontSize: "1.8rem",
                  fontWeight: 700,
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: "#fff",
                  letterSpacing: "-0.03em",
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontSize: "11px",
                  color: "rgba(255,255,255,0.35)",
                  marginTop: 4,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}>
                  {stat.label}
                  {stat.sub && (
                    <span style={{ display: "block", color: "#c6ff3d", fontSize: "10px", marginTop: 2 }}>
                      {stat.sub}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </section>
  );
}