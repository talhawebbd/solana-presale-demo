export const PROJECT_NAME = "ROCKET";
export const TICKER = "$RKT";
export const TOTAL_SUPPLY = "1,000,000,000";
export const PRESALE_END_DATE = "2026-08-15T23:59:59Z";

export const TOKENOMICS = [
  { label: "Presale", value: 40, color: "#C6FF3D" },
  { label: "Liquidity", value: 25, color: "#FF6B35" },
  { label: "Marketing", value: 15, color: "#4DD0E1" },
  { label: "Team (Locked 12mo)", value: 10, color: "#9575CD" },
  { label: "Community Rewards", value: 10, color: "#F06292" },
];

export const ROADMAP = [
  {
    phase: "Q1",
    title: "Launch & Community",
    items: ["Website & socials live", "Presale launch", "Community building (X/Telegram)", "First 5,000 holders"],
  },
  {
    phase: "Q2",
    title: "CEX Listing",
    items: ["DEX liquidity lock", "Tier-1 CEX listing applications", "Marketing partnerships", "Holder milestone rewards"],
  },
  {
    phase: "Q3",
    title: "Staking / Utility",
    items: ["Staking dashboard launch", "Utility integrations", "Strategic partnerships", "10,000+ holders"],
  },
];

export const FAQ = [
  { q: "What is $RKT?", a: "$RKT is a community-driven Solana meme coin focused on building a fun, engaged holder base with real utility planned post-launch." },
  { q: "Is the contract audited?", a: "Audit details will be published before mainnet launch. This demo runs on Solana Devnet with no real funds at risk." },
  { q: "When does the presale end?", a: "Check the live countdown timer at the top of the page for the exact end date and time." },
  { q: "What chains are supported?", a: "$RKT is built natively on Solana for fast, low-cost transactions." },
  { q: "Can I buy on mobile?", a: "Wallet connect currently works best on desktop browsers with a wallet extension installed (e.g. Phantom)." },
  { q: "Is this a real investment?", a: "No. This is a demo/portfolio project. No real token or contract exists." },
];

export const TEAM = [
  { name: "Anonymous Founder", role: "Project Lead", avatar: "/team/avatar1.png" },
  { name: "Anonymous Dev", role: "Lead Developer", avatar: "/team/avatar2.png" },
  { name: "Anonymous Mod", role: "Community Manager", avatar: "/team/avatar3.png" },
];

export const SOCIAL_LINKS = {
  twitter: "#",
  telegram: "#",
  discord: "#",
};

export const HOW_TO_BUY_STEPS = [
  { step: 1, title: "Get a Solana Wallet", desc: "Download Phantom, Solflare, or Backpack from your browser's extension store." },
  { step: 2, title: "Fund with SOL", desc: "Buy SOL on an exchange and send it to your wallet address." },
  { step: 3, title: "Connect Your Wallet", desc: "Click 'Connect Wallet' above and approve the connection." },
  { step: 4, title: "Buy $RKT", desc: "Enter the amount of SOL you want to spend and confirm the transaction." },
];