"use client";

import { motion } from "framer-motion";
import { TEAM } from "@/lib/constants";
import { FiGithub, FiTwitter, FiLinkedin } from "react-icons/fi";

export default function Team() {
  return (
    <section className="section">
      <div className="container">
        <div className="tag">👥 Team</div>
        <h2 style={{
          fontSize: "clamp(2rem, 4vw, 3rem)",
          fontWeight: 700,
          letterSpacing: "-0.03em",
          marginBottom: "0.75rem",
          lineHeight: 1.1,
        }}>
          Anonymous.<br />Accountable.
        </h2>
        <p style={{
          color: "rgba(255,255,255,0.35)",
          marginBottom: "3.5rem",
          fontSize: "14px",
          maxWidth: 440,
          lineHeight: 1.7,
        }}>
          Community meme projects protect their builders. Full contract ownership transparency published before launch.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1.5rem",
        }}>
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "20px",
                padding: "2rem 1.5rem",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "1rem",
                textAlign: "center",
                transition: "all 0.3s ease",
                cursor: "default",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
                e.currentTarget.style.background = "rgba(255,255,255,0.02)";
              }}
            >
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, rgba(198,255,61,0.1), rgba(123,92,255,0.1))",
                  border: "2px solid rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "2.2rem",
                  transition: "all 0.3s ease",
                }}
              >
                {i === 0 ? "🚀" : i === 1 ? "💻" : "🎯"}
              </motion.div>
              
              <div>
                <div style={{
                  fontWeight: 700,
                  fontSize: "16px",
                  marginBottom: "0.25rem",
                  color: "#fff",
                }}>
                  {member.name}
                </div>
                <div style={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.3)",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  background: "rgba(255,255,255,0.04)",
                  padding: "2px 12px",
                  borderRadius: "100px",
                  display: "inline-block",
                }}>
                  {member.role}
                </div>
              </div>

              <div style={{
                display: "flex",
                gap: "0.5rem",
                marginTop: "0.5rem",
              }}>
                {[FiTwitter, FiGithub, FiLinkedin].map((Icon, idx) => (
                  <motion.a
                    key={idx}
                    href="#"
                    whileHover={{ y: -2, color: "#c6ff3d" }}
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "rgba(255,255,255,0.2)",
                      fontSize: "13px",
                      textDecoration: "none",
                      transition: "all 0.3s ease",
                    }}
                  >
                    <Icon />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}