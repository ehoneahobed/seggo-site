---
title: Update Seggo
description: Install a newer Seggo pilot build, and optionally get told when one is out.
sidebar:
  order: 5
---

## Install a newer version

### Mac app

1. Quit Seggo: press **Cmd+Q**, or choose **Quit Seggo** from its menu bar
   icon.
2. Open the new `.dmg` and drag **Seggo** onto **Applications** again,
   choosing **Replace**.

Your data and settings stay. If macOS asks for **Open Anyway** again, follow
the same steps as the [first time](/docs/start/install-macos/#the-first-time-open-anyway).

### Terminal install or Windows

1. Download the newer package and unpack it.
2. On macOS, run the installer again: `sh install.sh`. On Windows, close
   Seggo, then replace the files in your Seggo folder with the new ones.

It replaces the program in place and keeps your data and settings.

If Seggo is open, the new version is used the next time it starts. To restart
it now, log out and back in (or, on Windows, end `seggo.exe` in Task Manager),
then run `seggo open`.

Check which version you have with `seggo --version`.

## Get told about new versions (optional)

Seggo can tell you when a newer version is out. This is **off** until you
turn it on.

To turn it on, open **Workspace settings > Updates** and switch on **Check
for new versions**. Or add this line to Seggo's settings file (`config.toml`,
see [where Seggo installs](/docs/start/install/#where-seggo-installs)):

```toml
check_for_updates = true
```

When it's on:

- While Seggo is open, it asks GitHub at most once a day which version is
  newest, and also when you press **Check now**.
- This is the only request Seggo ever makes to another computer. It makes
  none while the setting is off.
- The request sends no cookies, no account, and nothing about you or your
  work.
- If a newer version is out, a banner says "New version available", with a
  **See what's new** link and how to update. Seggo never downloads or installs
  anything itself. **Dismiss** hides the banner until the next version.

:::note[During the pilot]
While the Seggo repository is private, the check shows "Couldn't check right
now". That's expected, not a bug.
:::
