// One Emoji for Your Wallet Today — a make.fun entry.
// Revised: swapped the bleeding emoji for money-with-wings — today the
// balance did not drip out, it flew out all at once.
//
// The whole entry is a single emoji: money with wings. Today Bitcoin
// slid about 9% and the $50.1k low barely held, so the wallet is not
// frozen or bleeding — its contents simply grew wings and left. This
// program writes that one emoji, and nothing else, to the output file.

import { mkdirSync, writeFileSync } from "node:fs";

const WALLET_TODAY = "💸";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WALLET_TODAY, "utf8");
