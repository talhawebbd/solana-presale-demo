"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQ as FAQ_DATA } from "@/lib/constants";
import { FiChevronDown } from "react-icons/fi";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div className="container" style={{ maxWidth: 720 }}>
        <div className="tag">❓ FAQ</div>
        <h2 style={{
          fontSize: "clamp(2rem, 4vw, 3rem)",
          fontWeight: 700,
          letterSpacing: "-0.03em",
          marginBottom: "0.5rem",
          lineHeight: 1.1,
        }}>
          Questions,<br />answered.
        </h2>
        <p style={{
          color: "rgba(255,255,255,0.35)",
          marginBottom: "3rem",
          fontSize: "15px",
        }}>
          Everything you need to know about $RKT.
        </p>

        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
        }}>
          {FAQ_DATA.map((item, i) => (
            <motion.div
              key={item.q}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              style={{
                background: openIndex === i 
                  ? "rgba(198,255,61,0.04)" 
                  : "rgba(255,255,255,0.02)",
                border: openIndex === i 
                  ? "1px solid rgba(198,255,61,0.12)" 
                  : "1px solid rgba(255,255,255,0.04)",
                borderRadius: "16px",
                overflow: "hidden",
                transition: "all 0.3s ease",
              }}
            >
              <motion.button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                whileHover={{ background: "rgba(255,255,255,0.02)" }}
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "1.2rem 1.5rem",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#fff",
                  textAlign: "left",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <span style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  color: openIndex === i ? "#fff" : "rgba(255,255,255,0.7)",
                  transition: "color 0.3s ease",
                }}>
                  {item.q}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: openIndex === i 
                      ? "rgba(198,255,61,0.15)" 
                      : "rgba(255,255,255,0.04)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: openIndex === i ? "#c6ff3d" : "rgba(255,255,255,0.3)",
                    fontSize: "14px",
                    flexShrink: 0,
                    transition: "all 0.3s ease",
                    border: openIndex === i 
                      ? "1px solid rgba(198,255,61,0.2)" 
                      : "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <FiChevronDown />
                </motion.div>
              </motion.button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: "hidden" }}
                  >
                    <p style={{
                      padding: "0 1.5rem 1.5rem",
                      fontSize: "13px",
                      color: "rgba(255,255,255,0.5)",
                      lineHeight: 1.8,
                      margin: 0,
                    }}>
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}