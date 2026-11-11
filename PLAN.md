# Seggo site: plan

The landing page and docs for Seggo, built by several AI tools at once
(Codex, Claude Code, Cursor) and coordinated through Seggo's own task board.
Building this site is also the first real test of Seggo's multi-tool features.

## What Seggo is

Seggo keeps your work moving between AI coding tools. When one tool stops
(you switch, it runs out of credits, or you want a second tool on the same
project), the next one picks up where it left off instead of starting over.

- **Runs on your computer.** No account. It shows its pages in your browser
  from `http://127.0.0.1`. Your history and handoffs stay on your computer.
  Nothing is uploaded. The only request it ever makes to the internet is an
  optional "Check for new versions", which is off unless you turn it on.
- **Works with the tools you already use:** Claude Code, Codex, Cursor,
  Gemini CLI, Antigravity and Claude Desktop. It can also import exported
  chats from ChatGPT, Claude.ai and Markdown notes. Claude Cowork has a
  limited, documented route (see the Seggo repo's `docs/CLAUDE_SURFACES.md`).
- **macOS and Windows.** The current release is the **v0.1.0 pilot**, shared
  privately with testers. The builds are not signed yet, so macOS and Windows
  show a warning on first run.
- **Changes are previewed and undoable.** When Seggo needs to change a tool's
  settings or a project's rules file, it shows the exact change first, writes
  only after you confirm, keeps it inside a marked Seggo section, and lists it
  under "What Seggo changed" so you can undo it.

### Features (use these names, they match the app)

| Feature | In plain words |
| --- | --- |
| Continue | Pick up any thread in another tool. "Continue in" lets you choose which tool. |
| Handoffs | A short note a tool saves: what was done, what failed, what's next. |
| Project context | Goals, decisions and open tasks your tools share for a project. |
| Search | Find old threads and handoffs, with filters by tool and project. |
| Working now | See which tool is working on what, and get a warning when two touch the same files. |
| Task board | One list of tasks per project, shared by you and your tools. Tools can take the next task themselves. |
| Task folders | Each task can get its own folder and branch (a git worktree), so tools don't step on each other. "Ready to merge" brings the work back. |
| Checkpoints | Seggo saves progress as a tool works, so nothing is lost if it stops. |
| Take over | Hand a stuck or running task to another tool. It starts from the last checkpoint, not from scratch. |
| Start tools for me | Optional, off by default. Seggo can open a tool on a task for you, and shows the exact command first. |
| Tools and connections | Turn each tool on or off, with a preview of every change. |
| What Seggo changed | Every change Seggo made to your setup, each with Undo. |
| Send feedback | Copies a report (version, OS, status check) with no history in it. |

### Source of truth

The Seggo app's repo is at `~/Work/seggo`. Read it, never edit it:
`README.md`, `docs/INSTALL.md`, `docs/TESTERS.md`, `docs/SOURCES.md`,
`docs/MCP.md`, `docs/UI.md`, `docs/AUTOMATION.md`, `docs/LIMITATIONS.md`,
`docs/CLAUDE_SURFACES.md`. If the site and those docs disagree, the docs win.
If a fact isn't there, leave a `TODO(obed): ...` note instead of guessing.

## Voice

- Plain words. Say "tool", "project", "handoff", "task". No jargon like
  "agentic", "orchestration layer", "seamless synergy".
- Short sentences. Say what it does, then why it matters.
- **Never invent** metrics, user counts, logos, testimonials, quotes, prices
  or release dates. No "trusted by", no "10x".
- No em dashes. Use commas, full stops or brackets.
- Honest about the pilot: unsigned builds, Windows not yet tried on many PCs,
  private downloads.

## Brand

- Name: **Seggo** (from *segue*). Wordmark is the word "Seggo" set in the
  system sans, weight 700, next to the logo.
- Logo: `public/favicon.svg` (two crossing curves, teal and sand, joining two
  dots). Copied from the app. Don't redraw it.
- Colours (in `src/styles/tokens.css`, from the app): deep teal `#1a4f49`
  (accent), sand `#b08a52`, paper `#f7f6f3`, ink `#1c1f24`, muted `#5f6570`.
  Dark mode uses the tokens' dark values.
- Feel: calm, premium, lots of space, light and dark. No stock photos. Use
  simple diagrams or real-looking UI sketches built with HTML and CSS
  (clearly illustrative, using made-up example data).

## Stack

Astro + Starlight, static output, deploy-ready for Vercel. Plain CSS with the
brand tokens (no Tailwind). Commands are in `README.md`.

## Site map

| URL | Page | Task |
| --- | --- | --- |
| `/` | Landing: hero, how it works, features | 1, 2 |
| `/privacy/` | How Seggo keeps your history on your computer | 3 |
| `/download/` | Pilot download and install steps (no public links yet) | 4 |
| `/docs/` | Docs overview | 5 |
| `/docs/start/...` | Install, first run, update, uninstall, feedback | 5 |
| `/docs/tools/...` | Connecting each tool | 6 |
| `/docs/parallel/...` | Task board, task folders, checkpoints, take over | 7 |
| `/404` | Not found | 8 |

## Tasks

Each task is one tool session. They are designed to run at the same time,
each in its own task folder. **Each task only edits the files it owns.** If a
task needs a change in a file it doesn't own, it writes the request in its
final summary instead.

### Shared files (avoid overlap)

- `src/layouts/Base.astro`, `src/components/Header.astro`,
  `src/components/Footer.astro`, `src/styles/site.css`,
  `src/styles/tokens.css`: **task 1 only.** The nav already links to every
  page, so nobody else needs to touch it.
- `astro.config.mjs`, `src/styles/starlight.css`: **task 8 only.** The docs
  sidebar is autogenerated from folders, so docs tasks never edit the config.
- `src/pages/index.astro` is already wired to Hero, HowItWorks and Features.
  Nobody needs to edit it.
- `package.json` / `package-lock.json`: no new dependencies without asking.
  If a task really needs one, say so in its summary.

Safe pairs to run first at the same time: 1 + 5, 2 + 6, 3 + 7, 4 + 8. Task 8
is best started after task 1, since it reads the final page titles.

### 1. Landing hero and "How it works"

- **Goal:** A clear hero ("Keep your work moving between AI tools" or
  better), one line on what Seggo is, a "Join the pilot" button to
  `/download/` and a "Read the docs" link. Then "How it works" in 3 or 4
  steps: work in one tool, Seggo saves a handoff, continue in another tool,
  or run several tools in parallel from the task board. Polish the shared
  header, footer and base styles.
- **Owns:** `src/components/home/Hero.astro`,
  `src/components/home/HowItWorks.astro`, `src/layouts/Base.astro`,
  `src/components/Header.astro`, `src/components/Footer.astro`,
  `src/styles/site.css`, `src/styles/tokens.css`.
- **Done when:** `npm run build` passes; the page looks good from 360px to
  1440px in light and dark; the header has a mobile menu; there's a visible
  focus style and a skip link; no invented numbers or quotes.

### 2. Features section

- **Goal:** A features section on the landing page with the features from
  the table above, grouped as "Pick up where you left off" (Continue,
  handoffs, project context, search), "Run tools side by side" (Working now,
  task board, task folders, checkpoints, take over, start tools for me) and
  "You stay in control" (runs locally, previewed changes, What Seggo
  changed). Optional small HTML/CSS illustrations of the app using made-up
  example data.
- **Owns:** `src/components/home/Features.astro` and any new files in
  `src/components/features/`.
- **Done when:** builds; keeps `id="features"` (the nav links to it);
  every claim matches the Seggo docs; looks good on mobile and desktop.

### 3. Privacy and local-first page

- **Goal:** Explain in plain words where Seggo keeps data (per OS), what it
  reads (each tool's history, read-only), what it never does (upload, send
  your history anywhere, edit a tool's files without a preview), secret
  masking (on by default, best-effort), the one optional internet request
  (update check), "What Seggo changed" and Undo, and what Send feedback
  includes and leaves out.
- **Owns:** `src/pages/privacy.astro` and new files in
  `src/components/privacy/`.
- **Done when:** builds; every statement traces to the Seggo repo's README
  or docs; limits are stated honestly (masking is best-effort).

### 4. Download page (pilot)

- **Goal:** A page for the v0.1.0 pilot with macOS and Windows sections:
  what you get (`seggo-<version>-macos-universal.tar.gz`,
  `seggo-<version>-windows-x64.zip`), short install steps (`sh install.sh`;
  `Install Seggo.cmd`), the unsigned-build warning and what to click, then
  `seggo open`. No public download links: show "The pilot is shared
  privately. Ask Obed for access." with a placeholder button (a `mailto:`
  placeholder or `#`, marked `TODO(obed)`). Detect the visitor's OS to show
  their section first, with both always reachable.
- **Owns:** `src/pages/download.astro` and new files in
  `src/components/download/`.
- **Done when:** builds; steps match `docs/INSTALL.md`; no real file links;
  links to `/docs/start/install/` for the full guide.

### 5. Docs: get started

- **Goal:** The docs overview and the getting-started pages: install on
  macOS, install on Windows, first run (`seggo open`, the guided tour,
  turning on a first tool), updating, uninstalling, and troubleshooting
  (`seggo doctor`, Send feedback / `seggo feedback`).
- **Owns:** `src/content/docs/docs/index.md` and everything in
  `src/content/docs/docs/start/`.
- **Done when:** builds; pages appear in the sidebar in a sensible order
  (`sidebar.order` in front matter); commands and file names match
  `docs/INSTALL.md` and `docs/TESTERS.md`.

### 6. Docs: connect your tools

- **Goal:** One overview page (what "turning a tool on" changes, the
  preview, Undo) and one page per tool: Claude Code, Codex, Cursor, Gemini
  CLI, Antigravity, Claude Desktop, Claude Cowork (limited route), and
  importing ChatGPT / Claude.ai / Markdown exports. Include where each tool's
  history lives on macOS and Windows and what Seggo can and can't read.
- **Owns:** everything in `src/content/docs/docs/tools/`.
- **Done when:** builds; facts match `docs/SOURCES.md`,
  `docs/CLAUDE_SURFACES.md`, `docs/MCP.md`; limits are stated (for example
  Cursor Agent CLI chats are detected but not read yet).

### 7. Docs: work in parallel

- **Goal:** Pages for Continue in another tool, Working now (and overlap
  warnings), the task board (columns, adding tasks, tools taking the next
  task, "Let tools mark work as done"), task folders and Ready to merge,
  checkpoints, take over, and the optional "Let Seggo start tools for me". End
  with a walkthrough: "Build a feature with two tools at once".
- **Owns:** everything in `src/content/docs/docs/parallel/`.
- **Done when:** builds; matches `docs/MCP.md` (task board, checkpoints) and
  the app's wording; the safety rules are clear (Seggo never pushes, never
  deletes unmerged work, merges only after you preview and confirm).

### 8. SEO, social image, favicon and 404

- **Goal:** Proper meta for every page: canonical URL, Open Graph and
  Twitter tags, a 1200x630 social image (`public/og.png`, built from the logo
  and brand colours, no invented claims), `robots.txt`, apple-touch icon, a
  friendly 404 page in the brand style, and Starlight head tags so docs share
  the same social image. Match Starlight's look to the brand.
- **Owns:** `src/components/Meta.astro`, `astro.config.mjs`,
  `src/styles/starlight.css`, `public/` (except `favicon.svg`, which stays
  as is), and the 404 page.
- **Done when:** builds; the site URL is a clearly marked placeholder
  (`TODO(obed): real domain`); social tags show in the built HTML of `/`,
  `/download/` and a docs page.

## After the tasks

Obed reviews each task's folder with Seggo's "Ready to merge", merges into
`main`, then decides on a GitHub remote, the domain and Vercel.
