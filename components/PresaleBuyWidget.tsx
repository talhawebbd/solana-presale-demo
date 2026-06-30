"use client";

import { useEffect, useState } from "react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { TICKER } from "@/lib/constants";
import { IS_DEMO_MODE } from "@/lib/solanaConfig";

export default function PresaleBuyWidget() {
  const { connection } = useConnection();
  const { publicKey, connected } = useWallet();
  const [balance, setBalance] = useState<number | null>(null);
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!publicKey) { setBalance(null); return; }
    connection.getBalance(publicKey).then((bal) => setBalance(bal / LAMPORTS_PER_SOL));
  }, [publicKey, connection]);

  const rktAmount = amount ? (parseFloat(amount) * 10000).toLocaleString() : "0";

  const handleBuy = () => {
    if (!amount || Number(amount) <= 0) { setStatus("Enter a valid SOL amount."); return; }
    setStatus(`Simulated: ${amount} SOL → ${rktAmount} ${TICKER} (Devnet demo)`);
  };

  return (
    <div style={{
      background: "rgba(255,255,255,0.02)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "20px",
      padding: "2rem",
      position: "sticky",
      top: "6rem",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h3 style={{ fontSize: "1rem", fontWeight: 700, letterSpacing: "-0.01em" }}>Buy {TICKER}</h3>
        <span style={{ fontSize: "11px", background: "rgba(198,255,61,0.1)", color: "#c6ff3d", border: "1px solid rgba(198,255,61,0.2)", padding: "4px 10px", borderRadius: "100px", fontWeight: 600, letterSpacing: "0.05em" }}>
          {IS_DEMO_MODE ? "DEVNET" : "LIVE"}
        </span>
      </div>

      {/* Rate display */}
      <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "1rem 1.2rem", marginBottom: "1.2rem" }}>
        <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", marginBottom: "0.3rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>Current rate</div>
        <div style={{ fontSize: "1.1rem", fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>1 SOL = 10,000 {TICKER}</div>
      </div>

      {connected && publicKey ? (
        <>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "rgba(255,255,255,0.35)", marginBottom: "1rem" }}>
            <span>Wallet: {publicKey.toBase58().slice(0,4)}...{publicKey.toBase58().slice(-4)}</span>
            <span>Balance: {balance !== null ? balance.toFixed(3) : "—"} SOL</span>
          </div>

          <div style={{ marginBottom: "0.6rem" }}>
            <label style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", display: "block", marginBottom: "0.4rem" }}>You pay (SOL)</label>
            <input
              type="number"
              placeholder="0.0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{
                width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "10px", padding: "12px 14px", color: "#fff", fontSize: "1.1rem",
                fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, outline: "none",
              }}
            />
          </div>

          <div style={{ textAlign: "center", color: "rgba(255,255,255,0.2)", fontSize: "12px", margin: "0.5rem 0" }}>↓</div>

          <div style={{ marginBottom: "1.2rem" }}>
            <label style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", display: "block", marginBottom: "0.4rem" }}>You receive ({TICKER})</label>
            <div style={{
              width: "100%", background: "rgba(198,255,61,0.04)", border: "1px solid rgba(198,255,61,0.15)",
              borderRadius: "10px", padding: "12px 14px", color: "#c6ff3d", fontSize: "1.1rem",
              fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600,
            }}>
              {rktAmount}
            </div>
          </div>

          <button
            onClick={handleBuy}
            style={{
              width: "100%", background: "#c6ff3d", color: "#080810", fontWeight: 700,
              fontFamily: "'Space Grotesk', sans-serif", fontSize: "15px",
              padding: "14px", borderRadius: "12px", border: "none", cursor: "pointer",
              letterSpacing: "-0.01em", transition: "opacity 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.9"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >
            Buy Now
          </button>

          {status && (
            <div style={{ marginTop: "1rem", padding: "10px 14px", background: "rgba(198,255,61,0.06)", border: "1px solid rgba(198,255,61,0.15)", borderRadius: "10px", fontSize: "12px", color: "rgba(255,255,255,0.5)", textAlign: "center" }}>
              {status}
            </div>
          )}
        </>
      ) : (
        <div style={{ textAlign: "center", paddingTop: "0.5rem" }}>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.35)", marginBottom: "1.2rem", lineHeight: 1.6 }}>
            Connect your Solana wallet to participate in the presale.
          </p>
          <WalletMultiButton style={{
            background: "#c6ff3d", color: "#080810", fontWeight: 700,
            fontFamily: "'Space Grotesk', sans-serif", borderRadius: "12px",
            width: "100%", justifyContent: "center", fontSize: "15px",
          }} />
        </div>
      )}
    </div>
  );
}