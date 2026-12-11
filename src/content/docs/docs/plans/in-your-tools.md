---
title: Use Seggo from your AI
description: A briefing at the start of every session, Seggo commands in your AI, reviews by a different AI, and Seggo running in the background.
sidebar:
  order: 2
---

You can do your daily work without opening Seggo. It runs in the background
and works through each AI's own hooks and its MCP server. Open its window for
history and settings.

## Turn it on once

On **Now**, the card **Let your AIs keep each other up to date** lists the AI
apps Seggo found. Click **Turn on**. Seggo shows every file it will change,
and changes nothing until you confirm. It works for every project and uses no
extra credits.

To turn it off, use the same switch. Seggo removes only what it added, and
never touches a command you wrote yourself.

Codex asks you to trust new hooks once. Type `/hooks` in Codex and approve
Seggo's.

| AI | Memory on Mac | Memory on Windows | Seggo commands |
| --- | --- | --- | --- |
| Claude Code | Yes | Yes | Yes |
| Codex | Yes | Yes | Yes, as `/prompts:seggo-…` |
| Gemini CLI | Yes | Yes | Yes |
| Cursor | Yes | Not yet | No |

## Seggo runs in the background

The first time you open Seggo, it sets itself to start at login with no
window. On a Mac it shows only in the menu bar; on Windows it runs out of
sight. Plans, reviews and `/seggo-status` keep working while you stay in your
AI. To change this, go to **Settings**.

## Every session starts briefed

Each AI saves what it learned after every turn. Each new session starts with:

- the project's memory: its goal and the decisions made;
- where the last handoff left the work;
- what your other AIs did in this project in the last three days;
- files nobody has committed yet;
- finished tasks and reviews waiting for you.

When something needs you, your AI says so in one line at the start of its
first reply, with the command to use. If an AI stops, nothing past its last
turn is lost.

## Commands

| Command | What it does |
| --- | --- |
| `/seggo` | Lists the commands and suggests the one that fits. |
| `/seggo-plan <goal>` | Your AI reads the code, without changing it, and drafts a plan of small tasks. |
| `/seggo-go` | Runs the newest drafted plan, the same as **Run this plan** in Seggo. |
| `/seggo-status` | What every AI and plan is doing now, with each working task's newest lines and files changed. |
| `/seggo-review` | A different AI reviews your uncommitted changes or your last commit. |
| `/seggo-handoff` | Saves where you are, so another AI can carry on. Also takes and finishes plan tasks. |
| `/seggo-remember <note>` | Adds a decision or fact to the memory every AI starts with. |

In Codex, type them as `/prompts:seggo-plan` and so on. Your tool's
autocomplete shows a one-line description of each. `/seggo-go` and
`/seggo-status` need Seggo running, which it is once it starts at login.

## Reviews by a different AI

Seggo uses Claude Code and Codex as reviewers, and never asks an AI to review
its own work. A reviewer only reads; it never changes your files.

- **On demand.** `/seggo-review` starts the other AI on your uncommitted
  changes or your last commit. The findings come back in the same chat, and
  your AI asks which ones to fix before it changes anything.
- **Your commits.** While Seggo runs, a commit of 20 or more changed lines in a
  folder an AI worked in today gets a review by a different AI than the one
  that worked there. Merges are skipped. At most 10 reviews a day per AI, one
  at a time per folder. Findings wait for your next session's briefing or
  `/seggo-status`. Turn this off in **Settings > Your AIs**.
- **Plan tasks.** Each finished task is checked before you see it. See
  [Give Seggo a goal](/docs/plans/give-a-goal/).

A review uses the reviewing AI's own subscription.
