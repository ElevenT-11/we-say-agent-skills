# search-and-qa

Use this for archive search, cited answers, and theme tracking.

## Search

Call:

```text
POST /api/agent/archive/search
```

Body:

```json
{ "query": "MCP", "limit": 10 }
```

Use the user's words first. For broad themes, retry with 2-4 short synonyms or Chinese/English variants. Merge duplicate entries.

## Cited Q&A

Call:

```text
POST /api/agent/archive/ask
```

Body:

```json
{ "question": "我最近主要在忙什么？", "maxEntries": 50 }
```

If citations are returned, use them as the primary evidence. Cite by title and recorded date.

If no citations return, do not turn absence into a conclusion. Say the index did not match, then use `entries` + `get entry` if the question can be answered from entry summaries.

## Search Result Format

```text
找到 3 处相关内容：

1. 《标题》, 2026-05-28
   相关点：...
   片段：...
```

## Answer Format

```text
结论：...

依据：
- 《标题》, 2026-05-28：...
```

