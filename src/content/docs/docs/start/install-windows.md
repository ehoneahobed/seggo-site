---
title: Install on Windows
description: Download, extract and install the Seggo pilot on Windows, and get past SmartScreen.
sidebar:
  order: 3
---

You don't need administrator rights. The installer works with Windows
PowerShell 5.1 or PowerShell 7.

:::caution[Windows is experimental]
Windows support hasn't been tested on a real PC yet, so a Mac is the
smoothest path for the pilot. If you try it and something goes wrong, please
[send feedback](/docs/start/troubleshooting/).
:::

## 1. Download

Download `seggo-<version>-windows-x64.zip` from the folder you were sent.
Download `SHA256SUMS` too if you can.

## 2. Extract

In File Explorer, right-click the zip, choose **Extract All…**, then
**Extract**.

## 3. Run the installer

In the extracted folder, double-click **Install Seggo.cmd**. If Windows asks
whether to run it, or shows SmartScreen, choose **Run** (or **More info >
Run anyway**). A window shows what it did. Press a key to close it.

Or, in PowerShell inside that folder:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\install.ps1
```

`-ExecutionPolicy Bypass` applies to that one run only.

The installer:

- checks `seggo.exe` and `seggo-watch.exe` against the `SHA256SUMS` file in
  the folder;
- copies them to `%LOCALAPPDATA%\Programs\Seggo`;
- adds that folder to your **user** PATH, once, and prints exactly what it
  adds;
- runs `Unblock-File` on the installed files, because browser downloads carry
  a "downloaded from the internet" mark.

:::tip[Install without extracting]
`.\install.ps1 -From $HOME\Downloads\seggo-<version>-windows-x64.zip`
installs straight from the zip.
:::

## If Windows blocks it

- **"Windows protected your PC"** (blue SmartScreen window): click **More
  info**, then **Run anyway**.
- **Smart App Control** (Windows 11), or your company's device policy, may
  block unsigned programs with no way past. If so, ask whoever manages your
  PC, or wait for a signed build.
- If an antivirus quarantines `seggo.exe`, tell the person who shared the
  build.

## 4. Open Seggo

Open a **new** PowerShell or Terminal window (so it sees the new PATH), then:

```powershell
seggo open
```

Seggo opens in your browser at `http://127.0.0.1:7420/`.

Next: [first run](/docs/start/first-run/).
