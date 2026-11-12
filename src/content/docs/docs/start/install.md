---
title: Install Seggo
description: Install the Seggo pilot on macOS or Windows. No account and no administrator rights needed.
sidebar:
  order: 1
---

Seggo installs in a couple of minutes. You don't need an account or
administrator rights.

## What you need

- A Mac (Apple Silicon or Intel) or a Windows PC.
- The pilot package for your computer. The pilot is shared privately, so
  there's no public link. To ask for access, email
  [contact@bozomalabs.com](mailto:contact@bozomalabs.com?subject=Seggo%20pilot%20access)
  and say whether you use a Mac or Windows.
- At least one AI tool you already use, such as Claude Code or Codex.

## Which file to download

| Computer | File |
| --- | --- |
| macOS | `seggo-<version>-macos-universal.tar.gz` (works on Apple Silicon and Intel) |
| Windows | `seggo-<version>-windows-x64.zip` |

Download `SHA256SUMS` too if it's there, into the same folder. The installer
uses it to check the files.

## The steps in short

1. Unpack the download.
2. Run the installer inside: `sh install.sh` on macOS, or double-click
   `Install Seggo.cmd` on Windows.
3. Open a **new** terminal window and run:

   ```sh
   seggo open
   ```

For the full steps, including what each warning looks like:

- [Install on macOS](/docs/start/install-macos/)
- [Install on Windows](/docs/start/install-windows/)

:::caution[These builds aren't signed yet]
macOS and Windows warn about programs from developers they can't identify.
The install pages say what you'll see and how to get past it. Only do this
for a download you got from the person who shared it with you.
:::

## Where Seggo installs

| | macOS | Windows |
| --- | --- | --- |
| Program | `~/.local/bin/seggo` | `%LOCALAPPDATA%\Programs\Seggo\seggo.exe` |
| Data (store, handoffs, shared context) | `~/.local/share/seggo/` | `%LOCALAPPDATA%\Seggo\` |
| Optional settings file | `~/.config/seggo/config.toml` | `%APPDATA%\Seggo\config.toml` |

`seggo doctor` prints these paths for your computer.
