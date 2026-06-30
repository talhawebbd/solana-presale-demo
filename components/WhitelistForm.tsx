"use client";

import { useState } from "react";

export default function WhitelistForm() {
  const [email, setEmail] = useState("");
  const [wallet, setWallet] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section">
      <div className="container">
        <div style={{
          background: "linear-gradient(135deg, rgba(198,255,61,0.05) 0%, rgba(123,92,255,0.05) 100%)",
          border: "1px solid rgba(198,255,61,0.12)",
          borderRadius: "24px",
          padding: "4rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 400, height: 200, background: "radial-gradient(circle, rgba(198,255,61,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

          <div className="tag" style={{ margin: "0 auto 1.5rem" }}>Early Access</div>
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: "0.75rem" }}>
            Get in before launch
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: "2.5rem", fontSize: "14px" }}>
            Whitelist spots are limited. Early access means better allocation.
          </p>

          {submitted ? (
            <div style={{ padding: "1.5rem", background: "rgba(198,255,61,0.08)", border: "1px solid rgba(198,255,61,0.2)", borderRadius: "12px", display: "inline-block" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>🎉</div>
              <p style={{ color: "#c6ff3d", fontWeight: 600, fontSize: "15px" }}>You're on the list!</p>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px", marginTop: "0.25rem" }}>We'll reach out when presale opens.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ maxWidth: 440, margin: "0 auto", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <input
                type="email" required placeholder="your@email.com" value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "10px", padding: "13px 16px", color: "#fff", fontSize: "14px",
                  outline: "none", width: "100%",
                }}
              />
              <input
                type="text" placeholder="Solana wallet (optional)" value={wallet}
                onChange={(e) => setWallet(e.target.value)}
                style={{
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "10px", padding: "13px 16px", color: "#fff", fontSize: "14px",
                  outline: "none", width: "100%",
                }}
              />
              <button type="submit" style={{
                background: "#c6ff3d", color: "#080810", fontWeight: 700,
                fontFamily: "'Space Grotesk', sans-serif", fontSize: "15px",
                padding: "14px", borderRadius: "10px", border: "none", cursor: "pointer",
                letterSpacing: "-0.01em",
              }}>
                Join Whitelist →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}