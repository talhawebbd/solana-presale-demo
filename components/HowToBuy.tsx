"use client";

import { motion } from "framer-motion";
import { HOW_TO_BUY_STEPS } from "@/lib/constants";
import PresaleBuyWidget from "./PresaleBuyWidget";

export default function HowToBuy() {
  return (
    <section id="how-to-buy" className="section">
      <div className="container">
        <div style={{
          display: "flex",
          gap: "5rem",
          alignItems: "flex-start",
          flexWrap: "wrap",
        }}>
          <div style={{ flex: "1 1 340px" }}>
            <div className="tag">💰 How to Buy</div>
            <h2 style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              marginBottom: "0.5rem",
              lineHeight: 1.1,
            }}>
              Four steps.<br />Under a minute.
            </h2>
            <p style={{
              color: "rgba(255,255,255,0.35)",
              marginBottom: "2.5rem",
              fontSize: "15px",
            }}>
              Get started with $RKT in just a few simple steps.
            </p>

            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
            }}>
              {HOW_TO_BUY_STEPS.map((s, i) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ x: 5 }}
                  style={{
                    display: "flex",
                    gap: "1.2rem",
                    padding: "1.2rem 1.5rem",
                    background: i === 0 ? "rgba(198,255,61,0.04)" : "rgba(255,255,255,0.02)",
                    borderRadius: "16px",
                    border: i === 0 ? "1px solid rgba(198,255,61,0.1)" : "1px solid rgba(255,255,255,0.04)",
                    position: "relative",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = i === 0 ? "rgba(198,255,61,0.1)" : "rgba(255,255,255,0.04)";
                    e.currentTarget.style.background = i === 0 ? "rgba(198,255,61,0.04)" : "rgba(255,255,255,0.02)";
                  }}
                >
                  <div style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: i === 0 
                      ? "linear-gradient(135deg, #c6ff3d, #a8e800)"
                      : "rgba(255,255,255,0.05)",
                    border: i === 0 ? "none" : "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "15px",
                    fontWeight: 700,
                    color: i === 0 ? "#080810" : "rgba(255,255,255,0.4)",
                    transition: "all 0.3s ease",
                  }}>
                    {s.step}
                  </div>
                  <div>
                    <h3 style={{
                      fontSize: "15px",
                      fontWeight: 600,
                      marginBottom: "0.3rem",
                      color: "#fff",
                    }}>
                      {s.title}
                    </h3>
                    <p style={{
                      fontSize: "13px",
                      color: "rgba(255,255,255,0.4)",
                      lineHeight: 1.6,
                    }}>
                      {s.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div style={{ flex: "1 1 340px" }}>
            <PresaleBuyWidget />
          </div>
        </div>
      </div>
    </section>
  );
}