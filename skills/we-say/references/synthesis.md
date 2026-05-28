# synthesis

Use this for daily, weekly, monthly, recent-profile, theme, mood, and action-item synthesis.

## Evidence Levels

| Level | Source | Use |
|------|--------|-----|
| Entry summary | `list` and `get entry` | Recent digests, quick reviews. |
| Transcript snippets | `get transcript` | Specific wording and close reading. |
| Indexed citations | `search` and `ask` | Cross-entry questions and cited themes. |

Keep these evidence levels distinct. If using entry summaries because the index missed, say so.

## Period Workflow

1. Parse the time range. For "recent", fetch 20 entries by default.
2. Fetch entries and paginate if needed.
3. Expand the most relevant entries with `get entry`.
4. Prefer `ask`/`search` for cross-entry claims that need citations.
5. Output one judgment, a theme table, action options, and sources.

## Output Template

```text
这段时间最核心的线索是：...

| 主题 | 信号 | 变化 | 下一步 | 来源 |
|------|------|------|--------|------|
| ... | ... | ... | ... | 《标题》, 日期 |

可以继续追的 3 个问题：
1. ...
2. ...
3. ...
```

## Guardrails

- Do not make clinical diagnoses.
- Do not overinterpret one short entry.
- Turn insights into 2-4 concrete next-step options when useful.
- Keep summaries readable; avoid long field-by-field dumps.

