"use client";

import { motion } from "framer-motion";
import { ROADMAP } from "@/lib/constants";
import { FiCheck } from "react-icons/fi";

export default function Roadmap() {
  return (
    <section id="roadmap" className="section">
      <div className="container">
        <div className="tag">🗺️ Roadmap</div>
        <h2 style={{
          fontSize: "clamp(2rem, 4vw, 3rem)",
          fontWeight: 700,
          letterSpacing: "-0.03em",
          marginBottom: "0.5rem",
          lineHeight: 1.1,
        }}>
          Built to last,<br />shipped in phases.
        </h2>
        <p style={{
          color: "rgba(255,255,255,0.35)",
          marginBottom: "3rem",
          fontSize: "15px",
          maxWidth: 440,
        }}>
          Our roadmap is designed for sustainable growth and community value.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem",
        }}>
          {ROADMAP.map((phase, i) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              style={{
                background: i === 0 
                  ? "linear-gradient(135deg, rgba(198,255,61,0.05), rgba(198,255,61,0.02))"
                  : "rgba(255,255,255,0.02)",
                border: i === 0 
                  ? "1px solid rgba(198,255,61,0.15)" 
                  : "1px solid rgba(255,255,255,0.05)",
                borderRadius: "20px",
                padding: "2rem",
                position: "relative",
                overflow: "hidden",
                transition: "all 0.4s ease",
                cursor: "default",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.background = i === 0 
                  ? "linear-gradient(135deg, rgba(198,255,61,0.08), rgba(198,255,61,0.03))"
                  : "rgba(255,255,255,0.04)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = i === 0 ? "rgba(198,255,61,0.15)" : "rgba(255,255,255,0.05)";
                e.currentTarget.style.background = i === 0 
                  ? "linear-gradient(135deg, rgba(198,255,61,0.05), rgba(198,255,61,0.02))"
                  : "rgba(255,255,255,0.02)";
              }}
            >
              {i === 0 && (
                <div style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: "linear-gradient(90deg, #c6ff3d, transparent)",
                }} />
              )}
              
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "1rem",
              }}>
                <div style={{
                  fontSize: "24px",
                  fontWeight: 700,
                  color: i === 0 ? "#c6ff3d" : "rgba(255,255,255,0.2)",
                }}>
                  {phase.phase}
                </div>
                {i === 0 && (
                  <span style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    color: "#080810",
                    background: "#c6ff3d",
                    padding: "2px 10px",
                    borderRadius: "100px",
                    letterSpacing: "0.05em",
                  }}>
                    CURRENT
                  </span>
                )}
              </div>
              
              <h3 style={{
                fontSize: "1.1rem",
                fontWeight: 700,
                marginBottom: "1.2rem",
                letterSpacing: "-0.02em",
                color: "#fff",
              }}>
                {phase.title}
              </h3>
              
              <ul style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "0.6rem",
              }}>
                {phase.items.map((item) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    style={{
                      fontSize: "13px",
                      color: "rgba(255,255,255,0.5)",
                      display: "flex",
                      gap: "0.6rem",
                      alignItems: "flex-start",
                      lineHeight: 1.5,
                    }}
                  >
                    <span style={{
                      color: i === 0 ? "#c6ff3d" : "rgba(255,255,255,0.15)",
                      marginTop: 2,
                      flexShrink: 0,
                      fontSize: "12px",
                    }}>
                      <FiCheck />
                    </span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}