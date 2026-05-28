#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { homedir } from "node:os";

function parseEnv(text) {
  const values = {};
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const match = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (!match) continue;
    values[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
  return values;
}

async function loadConfig() {
  const file = join(homedir(), ".config", "we-say", "agent.env");
  let fromFile = {};
  try {
    fromFile = parseEnv(await readFile(file, "utf8"));
  } catch {
    // Missing local config is handled below.
  }

  const baseUrl = process.env.TONGTOC_API_BASE_URL || fromFile.TONGTOC_API_BASE_URL || "https://we-say.cc";
  const token = process.env.WE_SAY_API_KEY || process.env.TONGTOC_AGENT_TOKEN || fromFile.WE_SAY_API_KEY || fromFile.TONGTOC_AGENT_TOKEN;
  if (!token) {
    throw new Error("Missing We Say API key. Set WE_SAY_API_KEY or create ~/.config/we-say/agent.env.");
  }

  return { baseUrl: baseUrl.replace(/\/+$/, ""), token };
}

function usage() {
  return `Usage:
  node scripts/wesay-api.mjs list [limit]
  node scripts/wesay-api.mjs get <entryId>
  node scripts/wesay-api.mjs transcript <entryId> [segmentLimit] [segmentOffset]
  node scripts/wesay-api.mjs search <query> [limit]
  node scripts/wesay-api.mjs ask <question> [maxEntries]`;
}

async function request(path, options = {}) {
  const { baseUrl, token } = await loadConfig();
  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      authorization: `Bearer ${token}`,
      ...(options.body ? { "content-type": "application/json" } : {}),
      ...(options.headers || {})
    }
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = payload && typeof payload === "object" && payload.error ? payload.error : `Request failed with ${response.status}`;
    throw new Error(error);
  }
  return payload;
}

const [command, ...args] = process.argv.slice(2);
try {
  let result;

  if (command === "list") {
    const limit = Number(args[0] || 10);
    result = await request(`/api/agent/entries?limit=${encodeURIComponent(limit)}`);
  } else if (command === "get") {
    if (!args[0]) throw new Error(usage());
    result = await request(`/api/agent/entries/${encodeURIComponent(args[0])}`);
  } else if (command === "transcript") {
    if (!args[0]) throw new Error(usage());
    const params = new URLSearchParams();
    if (args[1]) params.set("segmentLimit", args[1]);
    if (args[2]) params.set("segmentOffset", args[2]);
    const query = params.toString();
    result = await request(`/api/agent/entries/${encodeURIComponent(args[0])}/transcript${query ? `?${query}` : ""}`);
  } else if (command === "search") {
    if (!args[0]) throw new Error(usage());
    result = await request("/api/agent/archive/search", {
      method: "POST",
      body: JSON.stringify({ query: args[0], limit: Number(args[1] || 10) })
    });
  } else if (command === "ask") {
    if (!args[0]) throw new Error(usage());
    result = await request("/api/agent/archive/ask", {
      method: "POST",
      body: JSON.stringify({ question: args[0], maxEntries: Number(args[1] || 50) })
    });
  } else {
    throw new Error(usage());
  }

  console.log(JSON.stringify(result, null, 2));
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
