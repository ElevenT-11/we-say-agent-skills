# entries

Use this for recent entries, single-entry details, and transcript review.

## List Recent Entries

Call:

```text
GET /api/agent/entries?limit=10
```

For broader recent analysis, use `limit=20` or paginate with `offset`.

Key fields:

| Field | Meaning |
|------|---------|
| `id` | Entry id for detail/transcript calls. |
| `title` | Entry title. |
| `recordedAt` | Recording time. |
| `status` | `READY` entries can be analyzed fully. |
| `summary` | Entry-level short summary. |
| `keywords` | Useful theme signals. |
| `includeInIndex` | Whether search/ask can see indexed chunks. |

Output a compact table with date, title, state, core signal, and keywords. Do not restate every summary line-by-line; first synthesize common themes.

## Get One Entry

Call:

```text
GET /api/agent/entries/{entryId}
```

Use this when the user says "expand this one", gives an entry id/title, or asks for detail behind a recent list item.

Output:

1. One-sentence summary.
2. Emotional tone/status if present.
3. Timeline/events.
4. Keywords and extendable themes.
5. Follow-up questions.

## Transcript

Call:

```text
GET /api/agent/entries/{entryId}/transcript?segmentLimit=20&segmentOffset=0
```

Do not request full text unless the user explicitly asks for full transcript/export. Quote short relevant snippets only.

