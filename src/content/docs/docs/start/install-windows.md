---
title: Install on Windows
description: Download, extract and install the Seggo pilot on Windows, and get past SmartScreen.
sidebar:
  order: 3
---

You don't need administrator rights, and there's no installer to run:
Seggo is one folder you keep where you like.

:::caution[Windows is experimental]
Windows support hasn't been tested on a real PC yet, so a Mac is the
smoothest path for the pilot. If you try it and something goes wrong, please
[send feedback](/docs/start/troubleshooting/).
:::

## 1. Download

Download the Windows zip from the [download page](/download/).

## 2. Extract

In File Explorer, right-click the zip, choose **Extract All…**, then
**Extract**.

## 3. Put the Seggo folder where it can stay

The zip holds one folder, **Seggo**. Move it somewhere it can stay, such as
your Documents folder. Your AI apps connect to the programs in its
**helpers** folder, so if you move it later, open Seggo again and it
reconnects them.

## 4. Open Seggo

Double-click **Seggo.exe** in the Seggo folder. Seggo opens in its own
window, with its icon in the taskbar, and adds a **Seggo** shortcut to the
Start menu. Next time, search for Seggo in the Start menu.

Closing the window quits Seggo and stops the AIs it started. Plans carry on
where they left off the next time you open it.

Seggo's window uses Microsoft Edge WebView2, which comes with Windows 11 and
up-to-date Windows 10. On a PC without it, Seggo opens in your browser
instead.

## If Windows blocks it

- **"Windows protected your PC"** (blue SmartScreen window): click **More
  info**, then **Run anyway**. The pilot isn't signed yet.
- **Smart App Control** (Windows 11), or your company's device policy, may
  block unsigned programs with no way past. If so, ask whoever manages your
  PC, or wait for a signed build.
- If your antivirus blocks the download or quarantines a Seggo file, please
  don't turn it off for Seggo. [Send feedback](/docs/start/troubleshooting/)
  instead, so we can fix it.

Next: [first run](/docs/start/first-run/).
