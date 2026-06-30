import { clusterApiUrl } from "@solana/web3.js";

// IMPORTANT: This demo runs on Devnet so no real funds are ever at risk.
// For a real client order, switch this to "mainnet-beta" — see Section 10 of the project blueprint.
export const SOLANA_NETWORK: "devnet" | "mainnet-beta" = "devnet";

export const SOLANA_RPC_ENDPOINT = clusterApiUrl(SOLANA_NETWORK);

export const IS_DEMO_MODE = true; // Set to false only for a real client's live presale logic