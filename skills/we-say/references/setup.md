# setup

Use this when configuring We Say access, persisting an API key, or troubleshooting empty/failed results.

## Persistent Key

Store the key locally in:

```text
~/.config/we-say/agent.env
```

Content:

```text
TONGTOC_API_BASE_URL=https://we-say.cc
WE_SAY_API_KEY=wsa_...
```

Create it with user-only permissions. In a shell:

```bash
mkdir -p "$HOME/.config/we-say"
umask 077
printf '%s\n' 'TONGTOC_API_BASE_URL=https://we-say.cc' 'WE_SAY_API_KEY=wsa_...' > "$HOME/.config/we-say/agent.env"
chmod 600 "$HOME/.config/we-say/agent.env"
```

Never print the key after saving it. When verifying, redact it.

## API Defaults

- Base URL: `https://we-say.cc`
- Header: `Authorization: Bearer <key>`
- Key env names: `WE_SAY_API_KEY` preferred, `TONGTOC_AGENT_TOKEN` supported.

## Common Problems

### Invalid or expired Agent token

The key is revoked, expired, mistyped, or from a different environment. Ask the user to create a new key in We Say and save it again.

### Empty entries but token is accepted

Possible causes:

1. The token owner has no visible entries.
2. The user created a key in a different We Say account.
3. Entries are not uploaded or processed yet.

Try `GET /api/agent/entries?limit=10` before search or ask.

### Search or ask has no citations

Search and Q&A only cover indexed entries. Fall back to `list` + `get` entry-summary evidence and say the index did not match.

### Local development

Only use `http://127.0.0.1:3000` when the user explicitly says they are debugging a local We Say app. Normal users should use `https://we-say.cc`.

