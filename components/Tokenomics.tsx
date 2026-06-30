"use client";

import { motion } from "framer-motion";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { TOKENOMICS, TOTAL_SUPPLY, TICKER } from "@/lib/constants";

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: "rgba(8,8,16,0.95)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "12px",
        padding: "12px 16px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
      }}>
        <p style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>
          {payload[0].name}
        </p>
        <p style={{ color: "#c6ff3d", fontSize: "20px", fontWeight: 700 }}>
          {payload[0].value}%
        </p>
      </div>
    );
  }
  return null;
};

export default function Tokenomics() {
  return (
    <section id="tokenomics" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="tag">📊 Tokenomics</div>
          <h2 style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            marginBottom: "0.5rem",
            lineHeight: 1.1,
          }}>
            Fair distribution.<br />No surprises.
          </h2>
          <p style={{
            color: "rgba(255,255,255,0.4)",
            marginBottom: "3rem",
            fontSize: "15px",
          }}>
            Total supply: <span style={{ color: "#c6ff3d", fontWeight: 700 }}>{TOTAL_SUPPLY} {TICKER}</span>
          </p>

          <div style={{
            display: "flex",
            gap: "4rem",
            alignItems: "center",
            flexWrap: "wrap",
            background: "rgba(255,255,255,0.02)",
            borderRadius: "24px",
            padding: "3rem",
            border: "1px solid rgba(255,255,255,0.04)",
          }}>
            <div style={{ flex: "1 1 300px", height: 320 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={TOKENOMICS}
                    dataKey="value"
                    nameKey="label"
                    cx="50%"
                    cy="50%"
                    outerRadius={130}
                    innerRadius={75}
                    paddingAngle={3}
                    strokeWidth={0}
                  >
                    {TOKENOMICS.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {TOKENOMICS.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "1rem 1.2rem",
                    borderRadius: "12px",
                    background: i === 0 ? "rgba(198,255,61,0.04)" : "transparent",
                    border: i === 0 ? "1px solid rgba(198,255,61,0.08)" : "1px solid transparent",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = i === 0 ? "rgba(198,255,61,0.04)" : "transparent";
                    e.currentTarget.style.borderColor = i === 0 ? "rgba(198,255,61,0.08)" : "transparent";
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.9rem" }}>
                    <span style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: item.color,
                      display: "block",
                      flexShrink: 0,
                      boxShadow: `0 0 20px ${item.color}40`,
                    }} />
                    <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)" }}>
                      {item.label}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div style={{
                      width: 80,
                      height: 4,
                      borderRadius: 2,
                      background: "rgba(255,255,255,0.06)",
                      overflow: "hidden",
                    }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        style={{
                          height: "100%",
                          background: `linear-gradient(90deg, ${item.color}, ${item.color}dd)`,
                          borderRadius: 2,
                          boxShadow: `0 0 20px ${item.color}40`,
                        }}
                      />
                    </div>
                    <span style={{
                      fontSize: "14px",
                      fontWeight: 700,
                      fontFamily: "'Space Grotesk', sans-serif",
                      color: "#fff",
                      minWidth: 36,
                      textAlign: "right",
                    }}>
                      {item.value}%
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}