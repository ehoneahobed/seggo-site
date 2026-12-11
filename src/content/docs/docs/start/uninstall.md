---
title: Uninstall Seggo
description: Undo Seggo's changes to your tools, then remove the program and, if you want, its data.
sidebar:
  order: 6
---

Uninstalling has two parts. First undo the changes Seggo made to your tools,
using its own previews. Then remove the program.

## 1. Turn Seggo off everywhere

1. Open Seggo (the Mac app, or `seggo open`) and go to **Tools**. Switch each tool **Off**. Each switch
   shows exactly what it will remove before it does.
2. In **Settings**, set **Start at login** (Windows: **Start when you sign
   in**) to **Off**. Or from a terminal, run `seggo autostart off`, then run
   the `--apply` command it prints.

## 2. Remove the program

### Mac app

Quit Seggo (**Cmd+Q**, or **Quit Seggo** from its menu bar icon), then drag
**Seggo** from Applications to the Bin.

Its data stays in `~/Library/Application Support/Seggo/` (or
`~/.local/share/seggo/` if you also use the `seggo` command) until you delete
that folder. Its log is in `~/Library/Logs/Seggo/`.

### Terminal install or Windows

Run the uninstaller from the folder you unpacked when you installed:

- macOS:

  ```sh
  sh uninstall.sh
  ```

- Windows: in Seggo, open **Settings**, undo its changes under **What Seggo
  changed**. Close Seggo, then delete the Seggo folder and the **Seggo**
  shortcut in the Start menu.

The macOS uninstaller:

- checks with `seggo doctor` that nothing is still on;
- removes the program and the PATH entry the installer added;
- prints where Seggo's data folder is, and asks before deleting it.
