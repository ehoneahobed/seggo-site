---
title: Uninstall Seggo
description: Undo Seggo's changes to your tools, then remove the program and, if you want, its data.
sidebar:
  order: 6
---

Uninstalling has two parts. First undo the changes Seggo made to your tools,
using its own previews. Then remove the program.

## 1. Turn Seggo off everywhere

1. Run `seggo open` and go to **Tools**. Switch each tool **Off**. Each switch
   shows exactly what it will remove before it does.
2. In **Settings**, set **Start at login** (Windows: **Start when you sign
   in**) to **Off**. Or from a terminal, run `seggo autostart off`, then run
   the `--apply` command it prints.

## 2. Run the uninstaller

From the folder you unpacked when you installed:

- macOS:

  ```sh
  sh uninstall.sh
  ```

- Windows (PowerShell):

  ```powershell
  powershell -NoProfile -ExecutionPolicy Bypass -File .\uninstall.ps1
  ```

The uninstaller:

- checks with `seggo doctor` that nothing is still on;
- removes the program and the PATH entry the installer added;
- prints where Seggo's data folder is, and asks before deleting it.
