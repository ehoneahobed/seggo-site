---
title: Gemini CLI
description: How Seggo reads Gemini CLI history and what turning Gemini CLI on changes.
sidebar:
  order: 5
---

**Status:** history is read, and Gemini CLI can be turned on.

## Where its history lives

| macOS | Windows |
| --- | --- |
| `~/.gemini` | `%USERPROFILE%\.gemini` |

If you set `GEMINI_HOME` or `GEMINI_CLI_HOME`, Seggo uses that instead.

## What Seggo reads

- Chat sessions under `tmp/<project>/chats/`, including the older single-file
  format, read-only.

## What it can't read

- Some installs only have Gemini CLI's prompt log (`logs.json`). From that,
  Seggo gets **your prompts only**: no model replies and no tool calls.

## What turning it on changes

Only after you confirm the preview:

| What | Where |
| --- | --- |
| Seggo's MCP entry | `~/.gemini/settings.json` |
| Rules section | `GEMINI.md` in each chosen project |

Gemini CLI has no session-end hook, so everything relies on the rules
section. You can always ask directly: "Save a Seggo handoff for this work."
