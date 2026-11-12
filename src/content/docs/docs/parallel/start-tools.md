---
title: Let Seggo start tools for me
description: Optionally open a tool on a task after reviewing the exact command.
sidebar:
  order: 5
---

Seggo can open an installed tool on a task, but only after you allow it. This setting is optional and off until you approve it.

## Before anything opens

In a Start, Continue or Hand to panel, Seggo shows:

- the tool it found on your computer;
- the folder it will open;
- **What will run**, with the exact command and full path;
- **Do it yourself instead**, which is always available.

The first time you choose **Open in &lt;tool&gt;**, Seggo asks **Allow Seggo to open your tools?** Choose **Allow** to turn on **Let Seggo start tools for me** and continue. Choose **Not now** to follow the manual steps.

## What opening a tool does

Command-line tools open in a visible Terminal or PowerShell window in the task folder. Seggo supplies its prompt as the first message. Desktop apps open on your computer and Seggo copies the prompt for you to paste into a new chat.

Nothing runs hidden or in the background. Seggo does not pass passwords, keys or settings to the tool. Each launch appears under **Settings → Starting tools → Tools Seggo started**.

Turn the setting off at any time, or undo it from **What Seggo changed**. You can keep using the board and copy prompts manually when it is off.

This setting does not let Seggo wake an idle tool later. Automatic next-task selection happens only when a running tool finishes and asks for another task.
