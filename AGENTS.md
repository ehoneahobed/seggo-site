# Instructions for AI tools working on seggo-site

This repo is the landing page and docs for **Seggo**. Read `PLAN.md` first.
It has the product summary, voice, brand, site map and the task list.

## How to work

1. Work on **one task** from `PLAN.md`. If Seggo's task board gave you a
   task, use that one. Only edit the files your task owns (listed in
   PLAN.md). If you need a change in another file, say so in your summary.
2. If you're connected to Seggo, use its tools: take or claim your board
   task, save a checkpoint after each meaningful step or commit
   (`save_checkpoint` with done, remaining and next step), and finish with
   `complete_task` and a short summary. That way another tool can take over
   if you stop.
3. Run `npm run build` before you finish. It must pass.
4. Commit on your task branch with a clear message. Don't push, don't merge,
   don't add a git remote.
5. Finish with a short summary: what you changed, how to see it
   (`npm run dev`, then the URL), and anything left to do.

## Rules

- **Facts come from `~/Work/seggo`** (README.md and docs/). Read it, never
  edit it. If a fact isn't there, write `TODO(obed): ...` instead of
  guessing.
- **Never invent** metrics, testimonials, quotes, logos, user counts,
  prices or dates.
- Plain words, short sentences, **no em dashes**.
- Use the brand tokens in `src/styles/tokens.css`. Support light and dark,
  mobile to desktop, keyboard focus and good contrast.
- Example data in illustrations must be clearly made up (for example a
  project called `example-app`). Never copy real threads, handoffs, project
  names or paths from anyone's computer.
- No new npm dependencies without asking. No tracking or analytics scripts.
- Don't touch your own tool's settings, `~/.claude`, `~/.codex`, or files
  outside this repo.

## Commands

- `npm install` (already done; `node_modules` is present)
- `npm run dev`: local preview at http://localhost:4321
- `npm run build`: static site in `dist/`
- `npm run preview`: serve the built site
