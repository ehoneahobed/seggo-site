---
title: Give Seggo a goal
description: How Seggo turns a goal into tasks, shares them between your AIs, checks the work, and adds it to your project.
sidebar:
  order: 1
---

## Say what you want

On **Now**, pick the project and write the goal in your own words, such as
"add a login page with email and Google". Click **Plan it**.

An AI reads your project and writes a short plan: a few tasks, in order,
each small enough to check. Nothing runs yet.

## Look at the plan first

You can change the plan before it starts:

- **Edit the plan** to reword or remove tasks.
- **Pick the AI** for a task. Otherwise Seggo gives each task to an AI with
  room to spare.
- **Change the goal** if the plan missed the point.

When it looks right, click **Run this plan**.

Today Claude Code and Codex do plan tasks and reviews. Cursor and Gemini CLI
share the project memory, so they can pick up any of the work by hand.

## While it runs

- Up to three tasks run at once. Each runs in its own copy of your project,
  so your AIs never get in each other's way, and your own files stay as they
  are.
- When a task is done, a different AI checks it. An AI never reviews its own
  work.
- The plan card shows each task as Waiting, Working, Being checked, Ready for
  review or Done.

You can close the window. If you quit Seggo, its AIs stop, and the plan
carries on where it left off the next time you open Seggo.

## Watch an AI work

On a running task, **Working · Watch** opens a live view of what the AI is
doing: its output as it arrives and the files it has changed so far. A task
that failed or stopped shows **What it did** instead.

## Take over a task

To carry on yourself, click **Take over** on a working task, or in Watch.
Seggo stops the AI and keeps what it changed in the task's copy. The task is
now yours: Seggo won't restart it, even after a restart of Seggo. Then open
the copy in the tool you pick, from your own terminal or IDE, with the task as
the first message.

When you're done, send the task for review, or hand it back to an AI, which
carries on from the same copy.

## When it needs you

If a task fails or an AI runs out of room, the task shows **Needs you**,
and **Now** shows a count in the sidebar. You can:

- **Try again** with the same AI;
- **Give it to** another AI, which starts from the first one's notes;
- **Skip** it and let the rest carry on.

## Add the work to your project

When tasks are ready, click **Review the work** on the plan card. Each shows what changed and
what the reviewing AI said. Click **Add to project** to bring a task's work
into your project. You decide what goes in, and nothing is published until you
choose to.

Each AI works in a copy made from your project's git history. So before each
task starts, Seggo commits your latest work on your computer. You see which
files before you press Run, and files that look like they hold a secret are
left out.

If the project is on GitHub, **Publish to GitHub** on the plan card pushes
a branch and opens a pull request, after showing you exactly what it will do.

## After a plan finishes

A finished plan stays on Now, even after a restart. To add more, type in
**Add an idea to this plan** on its card: Seggo plans just that piece and shows it to you
before anything runs.

## Stop an AI

**Settings > Your AIs** lists every AI Seggo started and what it's doing.
**Stop** ends one at once.
