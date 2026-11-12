---
title: Antigravity
description: How Seggo reads Antigravity history, its limits, and what turning Antigravity on changes.
sidebar:
  order: 6
---

**Status:** history is read when its text transcripts exist, and Antigravity
can be turned on.

## Where its history lives

| macOS | Windows |
| --- | --- |
| `~/.gemini` | `%USERPROFILE%\.gemini` |

Antigravity shares its home folder with Gemini CLI, so `GEMINI_HOME` and
`GEMINI_CLI_HOME` move it too.

## What Seggo reads

- Text transcripts (`transcript.jsonl` or `transcript_full.jsonl`), read-only.

## What it can't read

- Antigravity's conversation database files aren't decoded. If a
  conversation has no text transcript, Seggo shows it as detected, not read.

## What turning it on changes

Only after you confirm the preview:

| What | Where |
| --- | --- |
| Seggo's MCP entry | `~/.gemini/config/mcp_config.json` |
| Rules section | `.agent/rules/seggo.md` in each chosen project |

If only the older `~/.gemini/antigravity/mcp_config.json` exists, Seggo uses
that. If both exist, it stops and names both rather than guess.

:::caution
Antigravity's rules location is the least certain of all the tools. If
Antigravity doesn't seem to follow Seggo's section, ask directly: "Save a
Seggo handoff for this work."
:::
