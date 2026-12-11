---
title: Use Seggo from your AI
description: Shared memory at the start of every session, /seggo-plan, and asking your AI what Seggo is doing.
sidebar:
  order: 2
---

You can do most of your work without leaving Claude Code, Codex, Gemini CLI
or Cursor. Seggo works through each tool's own hooks and its MCP server.

## Turn it on once

On **Now**, the card **Let your AIs keep each other up to date** lists the AI
apps Seggo found. Click **Turn on**. Seggo shows every file it will change,
and changes nothing until you confirm. It works for every project and uses no
extra credits.

To turn it off, use the same switch. Seggo removes only what it added.

## Every session starts with the project's memory

Once it's on, each AI saves what it learned after every turn, and each new
session starts already knowing the project: its goal, the decisions made and
where the last AI stopped. If one stops, nothing past the last turn is lost.

| AI | Memory on Mac | Memory on Windows | /seggo-plan |
| --- | --- | --- | --- |
| Claude Code | Yes | Yes | `/seggo-plan` |
| Codex | Yes | Yes | `/prompts:seggo-plan` |
| Gemini CLI | Yes | Yes | `/seggo-plan` |
| Cursor | Yes | Not yet | No |

Codex asks you to trust new hooks once. Type `/hooks` in Codex and approve
Seggo's.

## Plan from the chat

Type `/seggo-plan` followed by your goal, for example
`/seggo-plan add Stripe checkout`. Your AI reads the code without changing it
and sends Seggo a plan of small tasks. Open Seggo to look at the plan, change
it if you like, and click **Run this plan**. From there it runs like any
[plan from a goal](/docs/plans/give-a-goal/).

If you already wrote a `seggo-plan` command of your own, Seggo leaves it
alone.

## Ask what Seggo is doing

Ask your AI "what is Seggo doing?". It reads Seggo's running plans: each
task's state and, for a task an AI is working on, its newest lines and the
files it has changed so far. It only reads; it never changes a plan.

## Coming soon

These are planned and not in the current download yet:

- **Seggo in the background.** It starts at login with no window, so you
  never need to open it for daily work.
- **A briefing in every session.** What the other AIs did last, uncommitted
  work and review findings you haven't seen.
- **`/seggo-review`.** A different AI reviews your changes, and its findings
  come back in the same chat.
- **Automatic commit reviews.** Bigger commits get a background review by
  another AI, with a daily limit.
