---
name: we-say-skills
description: We Say personal video diary archive assistant. Use when the user wants to query, summarize, review, search, analyze themes in, or synthesize insights from their own We Say archive through the We Say Agent API, including recent diary digests, single-entry summaries, transcript review, theme tracking, cited Q&A, and access troubleshooting.
---

# We Say Archive

Use the We Say Agent API to read the user's own video diary archive and turn entries, transcripts, keywords, shownotes, and search results into cited summaries and answers.

## Credential Lookup

Before calling the API, find the user's API key in this order:

1. Environment variable `WE_SAY_API_KEY` or `TONGTOC_AGENT_TOKEN`.
2. Local private config file `~/.config/we-say/agent.env`.
3. A key the user explicitly provides in the current conversation.

The local config file uses `.env` format:

```text
TONGTOC_API_BASE_URL=https://we-say.cc
WE_SAY_API_KEY=wsa_...
```

If the user provides a new `wsa_...` key and asks to keep it available for future We Say requests, create or update `~/.config/we-say/agent.env` and set permissions to `600`. Never write the key into this skill, a repository file, chat output, or logs.

## API Entry Points

Default base URL: `https://we-say.cc`.

All requests use:

```text
Authorization: Bearer <WE_SAY_API_KEY>
```

Supported read-only routes:

| Route | Purpose |
|------|---------|
| `GET /api/agent/entries` | List entries. Supports `limit`, `offset`, `from`, `to`. |
| `GET /api/agent/entries/{entryId}` | Read one entry summary, events, keywords, shownotes, and metadata. |
| `GET /api/agent/entries/{entryId}/transcript` | Read transcript segments. Supports `segmentLimit`, `segmentOffset`, `includeFullText`. |
| `POST /api/agent/archive/search` | Search indexed archive chunks. |
| `POST /api/agent/archive/ask` | Answer with cited indexed chunks. |

Prefer `scripts/wesay-api.mjs` for API calls when running in a local coding agent. It handles credential loading, bearer headers, JSON bodies, and safe output.

## References

Read only the file needed for the user's request:

- Recent entries, single-entry details, transcripts: `references/entries.md`.
- Search and cited Q&A: `references/search-and-qa.md`.
- Daily/weekly/monthly synthesis, themes, action items: `references/synthesis.md`.
- Setup, persistent key storage, troubleshooting: `references/setup.md`.

## Data Rules

1. The token identifies one user and only returns archive content that token owner may access.
2. Respect the API response language and the user's current language.
3. Show `recordedAt` as a readable local date while preserving the original date in citations.
4. Treat `READY` entries as usable. Mark `PROCESSING` or `UPLOADING` entries as still processing.
5. `search` and `ask` cover indexed content only. No result does not prove the archive lacks that topic.
6. For analysis, prefer `ask` or `search` citations. If they miss but entries exist, fall back to entry-summary evidence and say so.
7. Do not output raw API keys, media URLs, or long transcript dumps unless the user explicitly asks for export/full text.

## Output Style

- Recent/period summaries: one main judgment, then a compact table with 4-6 themes: theme, signal, change, next step, source.
- Single entry: title, date, core summary, timeline, keywords, follow-up questions.
- Search results: numbered list with title, date, matched meaning, and relevance.
- Cited Q&A: support each key claim with source title and date, such as `《Title》, 2026-05-28`.
- If citations are missing, state whether the answer is index evidence or entry-summary evidence.

