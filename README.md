# We Say Agent Skills

Public skills for connecting AI agents to a user's own We Say archive.

## Install

Use an agent that supports local skills and ask it to install:

```text
https://github.com/ElevenT-11/we-say-agent-skills/tree/main/skills/we-say
```

After installation, store your We Say Agent API key in a local private config file:

```text
~/.config/we-say/agent.env
```

with:

```text
TONGTOC_API_BASE_URL=https://we-say.cc
WE_SAY_API_KEY=wsa_...
```

Do not commit or share your API key. The skill only needs the key locally on the machine running your agent.

