---
title: Install on macOS
description: Download, unpack and install the Seggo pilot on a Mac, and get past the unsigned-build warning.
sidebar:
  order: 2
---

The macOS package works on Apple Silicon and Intel Macs. You don't need
administrator rights.

## 1. Download

Download `seggo-<version>-macos-universal.tar.gz` from the folder you were
sent. Download `SHA256SUMS` too if you can, into the same folder.

## 2. Unpack

Double-click the `.tar.gz` file in Finder. It unpacks into a folder named
`seggo-<version>-macos-universal`.

## 3. Run the installer

Open Terminal, type `cd ` (with a space at the end), drag the unpacked folder
onto the Terminal window, and press Return. Then run:

```sh
sh install.sh
```

The installer:

- checks the program against the `SHA256SUMS` file inside the folder;
- copies `seggo` to `~/.local/bin/seggo` (set `SEGGO_INSTALL_DIR` to choose
  another folder);
- removes macOS's download quarantine mark from the installed program only,
  because macOS refuses to run an unsigned program downloaded through a
  browser. It changes nothing else;
- if `~/.local/bin` isn't on your PATH, prints the line to add to `~/.zshrc`
  and asks before adding it.

Then open a **new** Terminal window and check it worked:

```sh
seggo --version
```

It prints something like `seggo 0.x.y (abc1234)`.

:::tip[Install without unpacking]
You can point the installer at the archive instead:
`sh install.sh --from ~/Downloads/seggo-<version>-macos-universal.tar.gz`.
If `SHA256SUMS` is next to the archive, the archive is checked against it.
:::

## If macOS blocks it

If `seggo` won't run and macOS says it "cannot be opened because the
developer cannot be verified" (or "Apple could not verify..."):

1. Open **System Settings > Privacy & Security**.
2. Scroll down to **Security**. There's a line saying `"seggo" was blocked to
   protect your Mac`, with an **Open Anyway** button.
3. Click **Open Anyway**, confirm with your password or Touch ID, and run
   `seggo --version` again. Choose **Open** if asked once more.

## 4. Open Seggo

```sh
seggo open
```

This starts Seggo in the background if it isn't running, then opens it in your
browser at `http://127.0.0.1:7420/`. Seggo keeps running until you log out.

Next: [first run](/docs/start/first-run/).
