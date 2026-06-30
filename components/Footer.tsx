"use client";

import { PROJECT_NAME, TICKER, SOCIAL_LINKS } from "@/lib/constants";
import { FaTwitter, FaTelegramPlane, FaDiscord } from "react-icons/fa";
import { MdRocketLaunch } from "react-icons/md";
import { motion } from "framer-motion";

export default function Footer() {
  const socialIcons = [
    { href: SOCIAL_LINKS.twitter, icon: FaTwitter, label: "Twitter", color: "#1DA1F2" },
    { href: SOCIAL_LINKS.telegram, icon: FaTelegramPlane, label: "Telegram", color: "#0088cc" },
    { href: SOCIAL_LINKS.discord, icon: FaDiscord, label: "Discord", color: "#5865F2" },
  ];

  return (
    <footer style={{
      borderTop: "1px solid rgba(255,255,255,0.04)",
      padding: "3rem 0 2rem",
      background: "rgba(0,0,0,0.2)",
    }}>
      <div className="container">
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "2rem",
          marginBottom: "2rem",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{
              width: 36,
              height: 36,
              borderRadius: "10px",
              background: "linear-gradient(135deg, #c6ff3d, #a8e800)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1rem",
              color: "#080810",
            }}>
              <MdRocketLaunch />
            </div>
            <div>
              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                color: "#fff",
                fontSize: "1rem",
              }}>
                {PROJECT_NAME}
              </span>
              <span style={{
                color: "rgba(255,255,255,0.2)",
                marginLeft: 6,
                fontSize: "0.8rem",
                fontWeight: 500,
              }}>
                {TICKER}
              </span>
            </div>
          </div>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            {socialIcons.map(({ href, icon: Icon, label, color }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "rgba(255,255,255,0.3)",
                  fontSize: "16px",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                  position: "relative",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = color;
                  e.currentTarget.style.borderColor = `${color}40`;
                  e.currentTarget.style.background = `${color}10`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = "rgba(255,255,255,0.3)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                }}
              >
                <Icon />
              </motion.a>
            ))}
          </div>
        </div>

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
          paddingTop: "1.5rem",
          borderTop: "1px solid rgba(255,255,255,0.03)",
        }}>
          <p style={{
            fontSize: "11px",
            color: "rgba(255,255,255,0.15)",
            lineHeight: 1.7,
            maxWidth: 600,
          }}>
            Disclaimer: This is a demo/portfolio project. No real token, contract, or investment opportunity exists. Cryptocurrency investments carry significant risk including total loss of capital. Always conduct your own research before participating in any presale.
          </p>
          
          <p style={{
            fontSize: "10px",
            color: "rgba(255,255,255,0.1)",
            letterSpacing: "0.05em",
            whiteSpace: "nowrap",
          }}>
            © 2026 {PROJECT_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}