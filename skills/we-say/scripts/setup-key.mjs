#!/usr/bin/env node
import { mkdir, writeFile, chmod } from "node:fs/promises";
import { dirname, join } from "node:path";
import { homedir } from "node:os";

const key = process.argv[2] || process.env.WE_SAY_API_KEY || process.env.TONGTOC_AGENT_TOKEN;
const baseUrl = process.argv[3] || process.env.TONGTOC_API_BASE_URL || "https://we-say.cc";

if (!key || !key.startsWith("wsa_")) {
  console.error("Usage: node scripts/setup-key.mjs wsa_...");
  process.exit(1);
}

const target = join(homedir(), ".config", "we-say", "agent.env");
await mkdir(dirname(target), { recursive: true, mode: 0o700 });
await writeFile(target, `TONGTOC_API_BASE_URL=${baseUrl.replace(/\/+$/, "")}\nWE_SAY_API_KEY=${key}\n`, { mode: 0o600 });
await chmod(target, 0o600);

console.log(`Saved We Say API key to ${target} with user-only permissions.`);

