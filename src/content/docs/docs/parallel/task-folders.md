---
title: Task folders and review
description: Keep parallel changes separate, then preview them before merging.
sidebar:
  order: 3
---

By default, a task taken from the board gets its own folder and Git branch. This lets several tools work on one repository without sharing a working tree.

## How task folders work

For a repository named `example-app`, a task gets a folder beside the project under `example-app-seggo/` and a branch beginning with `seggo/`. The exact folder and branch appear on the task.

Seggo creates them from the project's current branch. If the matching worktree or branch already exists and belongs to this task, Seggo reuses it. If Git is unavailable or the project is not a repository, the task can still be claimed and the app explains why it will use the project folder.

Keep **Give each task its own folder** on when tools may edit the same codebase at once. A tool must work in the folder Seggo returns. It should not invent another folder or branch.

## Review finished work

When **Finished work needs review** is on, completed tasks wait in **Needs review**. Open a task to see its summary, changed files, latest checkpoint and history. You can:

- approve the task;
- request changes with a note;
- ask another tool to review it;
- choose **Ready to merge** when you are ready to bring it back.

Another tool may comment, approve or request changes. It cannot review its own work. Its approval may still wait for your confirmation, depending on Project settings.

## Ready to merge is your decision

**Ready to merge** shows the proposed Git action for you to preview. Seggo merges only after you confirm. A successful merge marks the task Done and can unblock dependent tasks.

Seggo never pushes. It never deletes unmerged work. Merging remains your action even when tools may mark tasks Done or review one another.
