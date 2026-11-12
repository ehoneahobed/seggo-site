---
title: The task board
description: Share one list of tasks between you and your tools.
sidebar:
  order: 2
---

Every project has a **Tasks** page. You and your connected tools use the same board, so the next piece of work is clear.

## Board columns

- **To do** is work that no tool holds.
- **Claimed** means a tool has taken the task but has not started it yet.
- **In progress** is active work.
- **Stalled** means Seggo saw that a held task stopped, for example at a usage limit.
- **Needs review** is finished work waiting for you to check.
- **Done** is accepted work.

A blocked task stays unavailable until every task it depends on is Done. A task can also be marked **Best for** one or more tools.

## Add and organise tasks

Choose **New task**, or use the **+** in To do for a quick title. Open the task to add details, priority, labels, dependencies and the tools it is best for.

Drag a card between columns, or focus it and press <kbd>Alt</kbd> + <kbd>Left</kbd> or <kbd>Right</kbd>. Board and List views share search and filters. **Team today** summarises work in progress, blocked work, expired claims and finished work from real task records.

## Let a tool take work

Open a task and choose **Give to a tool…** or **Open in &lt;tool&gt;**. A connected tool can also ask Seggo for the next suitable task. Two tools asking at the same time receive different tasks.

Seggo skips blocked tasks and tasks whose known files overlap active work. It prefers tasks marked for that tool, then priority and board order. A task with no recorded files cannot be checked for overlap yet.

The tool should mark the task In progress when it starts and save checkpoints while it works. Its claim has a lease. A checkpoint, task update or heartbeat renews it. If the lease expires, the task returns to To do with its checkpoints and task folder kept.

## Choose what happens when work finishes

In **Project settings**, **Finished work needs review** is on by default. A tool that finishes moves the task to Needs review. You can approve it or request changes with a note.

Turn that setting off to let tools mark work as Done. This changes review status only. It never gives a tool permission to merge or push.

This is the project control for **Let tools mark work as done**. Turn **Finished work needs review** back on when you want every completed task to stop in Needs review.

The optional **When a tool finishes a task, let it take the next one** setting lets a tool take another task when it finishes and asks Seggo. It does not wake an idle tool. You can limit how many tasks it takes in a row and set overrides per tool.

Next, learn how [task folders and Ready to merge](/docs/parallel/task-folders/) keep parallel changes separate.
