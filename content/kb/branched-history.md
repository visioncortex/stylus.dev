---
title: "Branched history: try another direction and keep the first"
description: Go back to any step in Stylus, take the design somewhere new, and switch between the versions. How branches and checkpoints work.
section: using
order: 3
published: 2026-12-22
---

In most design apps, history is a single line. Undo ten steps, change one thing, and the ten steps you undid are gone. So people save copies instead: `logo-v2`, `logo-v2-final`, `logo-v2-final-blue`.

In Stylus, those ten steps stay. Your new edit starts a **branch**, and the old steps wait beside it in **History**. Both versions live in the same project, one click apart.

## You never need to save {#saving}

Every edit is saved to disk as soon as you make it, yours and the agent's alike. If the app or your computer crashes, open the project again and your work and its history are still there.

History is only ever added to. Going back, undoing or starting a branch never deletes a step.

If your fingers press **⌘S** out of habit, that's fine. It saves a [checkpoint](#checkpoints), which is useful in its own way.

## Read the list {#read}

Choose **History** (the clock) on the left. The newest step is at the top, and a ring marks where you are now.

- **Similar steps are grouped.** **Type × 9** is nine typing steps in a row. Click the arrow to see each one.
- **Steps made by an agent carry its name.** Steps without a name are yours.
- **Uncheckpointed edits** are the steps since your last [checkpoint](#checkpoints).

![The History view beside an agent chat, with some steps marked Codex and others with no name](/kb/images/agent-history.webp "Steps marked Codex were made by the agent (2). The project and each asset have a colour (1), and an asset's steps sit on a line of their own (3).")

## Go back {#go-back}

- **Undo** (**⌘Z**, or **Ctrl+Z** on Windows and Linux) goes back one step at a time.
- **Click a step** to go straight to it, however far back it is.

The whole project goes back to how it was at that step. The later steps are still in the list, so click the top one to return.

## Start a branch {#branch}

Go back to where you want to try something different, and start editing. That's all it takes.

![Undoing a move, changing Version A to Version B, and History moving the earlier step onto a side branch](/kb/clips/history-branch.mp4 "Undo takes back the move, and typing \"B\" starts a new branch. The earlier move steps aside to a line of its own.")

The line you're working on stays on the left. The steps you left behind move to a line beside it, joined at the step where the two versions part.

## Switch between versions {#switch}

Click the last step of a branch to see that version. Click the top of the other line to go back.

![Clicking a step on the side branch to bring back Version A, then the top step to return to Version B](/kb/clips/history-switch.mp4 "One click brings back Version A, and another returns to Version B.")

If you edit while you're on the older version, you carry on from there. It becomes the line on the left, and the other version moves to the side.

To use something from one version in the other, copy it, switch, and paste.

## Mark a version with a checkpoint {#checkpoints}

A checkpoint is a bookmark in the history, with a name if you want one. It isn't needed to keep your work. It makes a version easy to find again.

| To | Do this |
|---|---|
| Add a checkpoint | Press **⌘S**, or choose **+** at the top of **History** |
| Add one with a name | Press **⇧⌘S**, type the name and choose **Create checkpoint** |
| Rename one | Double-click its name |
| Go back to one | Click it |

On Windows and Linux, use **Ctrl** where this table says ⌘.

**Add one to any branch you'll want to come back to.** To keep the list tidy, side branches without a checkpoint are hidden the next time you open the project. A checkpoint keeps the branch in view. If you've already moved on, click the last step of the branch, then press **⌘S**.

### Find a hidden branch {#hidden}

A hidden branch is still in the project. An agent can read the whole history, including the steps the list doesn't show, so describe what you're looking for:

> Look through this project's history for the version where the title said "Version A". Show me what it looked like, then add it as a new artboard.

It works from the old version and adds a copy to your current one, so nothing you have now is replaced.

## Try it with an agent {#agents}

Branches are handy when an agent is doing the drawing, because asking for another direction costs so little.

1. Add a checkpoint before you ask, and name it something like "Before colour".
2. Ask for the first direction. If you like it, add a checkpoint there too.
3. Click "Before colour", then ask for a different direction.

Each direction is now a branch you can click through. Going back changes the artwork, not the conversation, so tell the agent you've gone back. To rewind the chat as well, use [**Rewind chat** or **Fork chat**](/kb/work-with-an-agent#undo).

## Branch or second artboard? {#artboards}

A branch shows one version at a time. To see versions side by side, or show a client three options on one screen, duplicate the [artboard](/kb/artboards) and change the copy.

| | Branch | Second artboard |
|---|---|---|
| **Good for** | Trying an idea you may drop | Comparing and presenting options |
| **You see** | One version at a time | All of them together |
| **When you export** | The version you're on | Any artboards you choose |

## Assets have their own line {#assets}

Each asset in a project also has its own history line, in its own colour. Open one from **Assets** and **History** shows only its steps. See [Read the history](/kb/work-with-an-agent#history).
