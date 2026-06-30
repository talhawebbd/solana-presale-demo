"use client";

import { useState, useEffect } from "react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { useWallet } from "@solana/wallet-adapter-react";
import { PROJECT_NAME, TICKER } from "@/lib/constants";
import { FiMenu, FiX } from "react-icons/fi";
import { MdRocketLaunch } from "react-icons/md";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { connected, publicKey, disconnect } = useWallet();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Tokenomics", href: "#tokenomics" },
    { label: "Roadmap", href: "#roadmap" },
    { label: "How to Buy", href: "#how-to-buy" },
    { label: "FAQ", href: "#faq" },
  ];

  const truncatedAddress = publicKey 
    ? `${publicKey.toBase58().slice(0, 4)}...${publicKey.toBase58().slice(-4)}`
    : "";

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: "0.75rem 0",
          borderBottom: scrolled 
            ? "1px solid rgba(255,255,255,0.08)" 
            : "1px solid transparent",
          background: scrolled 
            ? "rgba(8,8,16,0.92)" 
            : "rgba(8,8,16,0.4)",
          backdropFilter: scrolled ? "blur(24px) saturate(1.4)" : "blur(10px)",
          transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.3)" : "none",
        }}
      >
        <div className="container" style={{ 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "space-between", 
          padding: "0 2rem",
          maxWidth: "1200px",
          margin: "0 auto",
        }}>
          {/* Logo - UPGRADED */}
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              textDecoration: "none",
              position: "relative",
            }}
          >
            <motion.div
              whileHover={{ rotate: [-10, 10, -10, 10, 0] }}
              transition={{ duration: 0.5 }}
              style={{
                width: 42,
                height: 42,
                borderRadius: "12px",
                background: "linear-gradient(135deg, #c6ff3d, #a8e800)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.2rem",
                color: "#080810",
                boxShadow: "0 0 40px rgba(198,255,61,0.2)",
                position: "relative",
              }}
            >
              <MdRocketLaunch />
              {/* Glow effect */}
              <div style={{
                position: "absolute",
                inset: -2,
                borderRadius: "14px",
                background: "linear-gradient(135deg, #c6ff3d, #a8e800)",
                opacity: 0.3,
                filter: "blur(10px)",
                zIndex: -1,
              }} />
            </motion.div>
            
            <div>
              <span style={{ 
                fontFamily: "'Space Grotesk', sans-serif", 
                fontWeight: 700, 
                fontSize: "1.2rem",
                letterSpacing: "-0.02em",
                color: "#fff",
                background: "linear-gradient(135deg, #fff, rgba(255,255,255,0.7))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>
                {PROJECT_NAME}
              </span>
              <span style={{ 
                color: "rgba(255,255,255,0.3)", 
                marginLeft: 4,
                fontSize: "0.85rem",
                fontWeight: 500,
              }}>
                {TICKER}
              </span>
            </div>
          </motion.a>

          {/* Desktop Navigation - UPGRADED with better styling */}
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "2.5rem",
          }} className="hidden md:flex">
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -2 }}
                style={{
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.6)",
                  textDecoration: "none",
                  letterSpacing: "0.02em",
                  transition: "all 0.3s ease",
                  position: "relative",
                  padding: "4px 0",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = "#fff";
                  const underline = e.currentTarget.querySelector('.link-underline') as HTMLElement;
                  if (underline) underline.style.width = "100%";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = "rgba(255,255,255,0.6)";
                  const underline = e.currentTarget.querySelector('.link-underline') as HTMLElement;
                  if (underline) underline.style.width = "0%";
                }}
              >
                {link.label}
                <span className="link-underline" style={{
                  position: "absolute",
                  bottom: -2,
                  left: 0,
                  width: "0%",
                  height: "2px",
                  background: "linear-gradient(90deg, #c6ff3d, #a8e800)",
                  transition: "width 0.3s ease",
                  borderRadius: "2px",
                  boxShadow: "0 0 20px rgba(198,255,61,0.3)",
                }} />
              </motion.a>
            ))}
          </div>

          {/* Wallet Connection - UPGRADED */}
          <div className="hidden md:block">
            {connected ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
              >
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: "rgba(255,255,255,0.06)",
                  padding: "6px 12px 6px 16px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(10px)",
                }}>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "#4ade80",
                      boxShadow: "0 0 20px rgba(74,222,128,0.5)",
                    }} 
                  />
                  <span style={{ 
                    fontSize: "12px", 
                    color: "rgba(255,255,255,0.7)",
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 500,
                  }}>
                    {truncatedAddress}
                  </span>
                </div>
                <motion.button
                  onClick={disconnect}
                  whileHover={{ scale: 1.05, background: "rgba(255,50,50,0.15)" }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    background: "rgba(255,50,50,0.08)",
                    color: "#ff6b6b",
                    border: "1px solid rgba(255,50,50,0.15)",
                    borderRadius: "12px",
                    padding: "8px 18px",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    fontFamily: "'Space Grotesk', sans-serif",
                    letterSpacing: "0.02em",
                  }}
                >
                  Disconnect
                </motion.button>
              </motion.div>
            ) : (
              <WalletMultiButton style={{
                background: "linear-gradient(135deg, #c6ff3d, #a8e800)",
                color: "#080810",
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "13px",
                borderRadius: "12px",
                padding: "10px 28px",
                height: "auto",
                boxShadow: "0 0 40px rgba(198,255,61,0.2)",
                transition: "all 0.3s ease",
                letterSpacing: "0.02em",
              }} />
            )}
          </div>

          {/* Hamburger Menu Button - UPGRADED */}
          <motion.button
            className="md:hidden"
            onClick={() => setOpen(!open)}
            whileTap={{ scale: 0.9 }}
            style={{
              color: "white",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "12px",
              padding: "10px 14px",
              cursor: "pointer",
              fontSize: "1.3rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.3s ease",
              backdropFilter: "blur(10px)",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "rgba(255,255,255,0.1)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "rgba(255,255,255,0.06)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
            }}
          >
            <motion.div
              animate={{ rotate: open ? 90 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {open ? <FiX /> : <FiMenu />}
            </motion.div>
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu - UPGRADED with better design */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{
              position: "fixed",
              top: "76px",
              left: "1rem",
              right: "1rem",
              zIndex: 49,
              background: "rgba(8,8,16,0.98)",
              backdropFilter: "blur(30px)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "20px",
              padding: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
              boxShadow: "0 20px 60px rgba(0,0,0,0.8)",
            }}
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ x: 5, color: "#fff" }}
                style={{
                  color: "rgba(255,255,255,0.6)",
                  textDecoration: "none",
                  fontSize: "15px",
                  fontWeight: 500,
                  padding: "12px 16px",
                  borderRadius: "12px",
                  transition: "all 0.3s ease",
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.03)",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.02)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.03)";
                }}
              >
                {link.label}
              </motion.a>
            ))}
            
            <div style={{ 
              marginTop: "0.5rem", 
              paddingTop: "0.5rem",
              borderTop: "1px solid rgba(255,255,255,0.06)",
            }}>
              {connected ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <div style={{
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.5)",
                    padding: "10px 14px",
                    background: "rgba(255,255,255,0.04)",
                    borderRadius: "12px",
                    border: "1px solid rgba(255,255,255,0.06)",
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}>
                    <span style={{ color: "rgba(255,255,255,0.3)" }}>Connected: </span>
                    {truncatedAddress}
                  </div>
                  <motion.button
                    onClick={() => { disconnect(); setOpen(false); }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      background: "rgba(255,50,50,0.1)",
                      color: "#ff6b6b",
                      border: "1px solid rgba(255,50,50,0.2)",
                      borderRadius: "12px",
                      padding: "14px",
                      fontWeight: 600,
                      cursor: "pointer",
                      fontSize: "14px",
                      fontFamily: "'Space Grotesk', sans-serif",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = "rgba(255,50,50,0.15)";
                      e.currentTarget.style.borderColor = "rgba(255,50,50,0.3)";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = "rgba(255,50,50,0.1)";
                      e.currentTarget.style.borderColor = "rgba(255,50,50,0.2)";
                    }}
                  >
                    Disconnect Wallet
                  </motion.button>
                </div>
              ) : (
                <WalletMultiButton style={{ 
                  background: "linear-gradient(135deg, #c6ff3d, #a8e800)",
                  color: "#080810", 
                  fontWeight: 700, 
                  borderRadius: "12px",
                  width: "100%",
                  justifyContent: "center",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "14px",
                  padding: "14px",
                  boxShadow: "0 0 30px rgba(198,255,61,0.1)",
                }} />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}