---
title: Work with an agent in Stylus
description: "How to design with Codex or Claude in Stylus: start a chat, point at things on the canvas, give useful instructions, and undo what you don't like."
section: using
order: 1
published: 2026-12-21
---

An agent in Stylus works on the same canvas as you. It can look at your artwork, draw, edit, generate images and trace them, and everything it does can be selected, changed or undone like your own work.

This guide assumes you've [set up Codex or Claude](/kb/set-up-agents).

## Start a chat {#start}

1. Open a project and choose **Agents** on the left.
2. Choose **+** to start a chat.
3. Pick the agent and model from the menu under the message box, or leave it as it is.
4. Say what you want and press **Enter**. **Shift+Enter** starts a new line.

![The Agents view, with the list of chats, an open chat and its message box](/kb/images/agent-redraw-thread.webp "A redraw chat for one vector asset. Redraw with Agent (1) opened it; + starts a new chat (2), listed below (3). Write in the message box (4) and choose the model under it (5).")

You can keep editing while the agent works. To stop it, press the button that replaces **Send**.

A chat stays with the agent you started it with, though you can change to another of that agent's models. You can have several chats open on a project, each working on something different.

## Point at what you mean {#point}

"Make that cup simpler" is hard to follow if there are six cups. There are three ways to be exact:

- **Select it.** Whatever you've selected is shared with your message, and shown as a label under the message box.
- **Mark it.** Choose **Annotate canvas** under the message box and drag a box around an area. The agent sees exactly that region.
- **Attach it.** Drop or paste images, or a text file such as a brief, into the message box.

![An address selected on a poster, and the label "1 selected text element" under the chat's message box](/kb/images/agent-selection.webp "The address on the poster is selected (1), so the label reads “1 selected text element” (2). Now “make this bigger” is enough.")

To point at an area instead, or at something that isn't a single object, annotate the canvas:

![An agent chat beside six logo ideas, with a box being dragged around one cup](/kb/images/agent-annotate-canvas.webp "Open Agents (1), write the request (2), check the model (3), choose Annotate canvas (4) and drag around the part you mean (5).")

## Give it something to work with {#instructions}

Tell an agent what you'd tell a designer:

- **What it's for.** "A poster for a neighbourhood café, printed at A3."
- **What to keep.** "Keep the lettering, only change the cup."
- **How many.** "Show me six directions side by side" gives you something to choose from.
- **How to make it.** "Draw it with simple shapes" or "generate an illustration, then trace it". The two give [different results](/kb/codex-vs-claude#drawing).

Then work in small steps. Pick a direction, say what's right about it and what isn't, and go again. Short corrections work better than one long request.

## Edit or redraw a single asset {#single-image}

An asset is either [raster or vector](/kb/the-editor#assets). Open one from **Assets** and the toolbar has a button for it:

- **Edit Image with Agent**, for raster assets, such as photos. The image the agent generates is used as it is.
- **Redraw with Agent**, for vector assets. The image the agent generates is vectorized automatically, and the vector version replaces the old one on the canvas.

![An agent redraws a cat illustration in a jumping pose](/demos/redraw-with-agent.mp4 "“Make this cat jump.” The new version replaces the old one everywhere it's placed.")

For a whole project told through its prompts, see [how to use ChatGPT for logo design](/kb/chatgpt-logo-design). To start from a drawing of your own, see the [sketch to vector tutorial](/kb/sketch-to-vector).

This opens a chat that can [see and change that asset alone](#access). Changes appear everywhere the asset is used in the project. For raster assets, earlier versions stay in the list on the left.

### If the colours shift {#recolour}

A redraw can come back in slightly different colours. In the clip above, the jumping cat is a brighter orange than the one it started from. Ask for the old colours in the same chat:

> can you recolor it closer to the original drawing

![The same chat after asking for a recolour, with the jumping cat now in softer peach and brown](/kb/images/agent-recolour.webp "One more message (1), and the coat, stripes and cream areas are back to the softer colours of the original.")

The pose stays the same. Only the colours change.

## See what it did, and undo it {#undo}

- While an agent is working in Stylus, its name shows at the top right of the window.
- **Undo** takes back the last change, whoever made it. If you've been editing at the same time, that may be yours.
- **History** lists every change and who made it. Choose any step to go back to it. Before a big request, press **⌘S** (**Ctrl+S** on Windows and Linux) to add a checkpoint, so the place to return to is easy to find.
- **Rewind chat** takes the *conversation* back to an earlier point. It doesn't change the artwork.
- **Fork chat** starts a second chat from any reply, to try another direction and keep the first.

### Read the history {#history}

**Each asset has its own history line.** An asset is raster or vector artwork kept in the project's **Assets**, and an agent often makes several along the way. The project has a line too, for changes on the canvas itself, such as placing an asset or moving it. The newest steps are at the top.

So you can follow how one asset was made without the rest getting in the way. Open an asset from **Assets**, and **History** starts with only its line showing.

![The History view beside an agent chat, with steps marked Codex and a separate line for one asset](/kb/images/agent-history.webp "The project and each asset have a colour (1). Steps made by an agent carry its name (2); steps without a name are yours. Here Codex made an asset on its own line (3), then placed it in the project.")

- **Click a name** at the top to hide or show its steps. **Alt-click** (**⌥-click** on a Mac) to see only that one.
- **Click a step** to go back to it.
- **Collapse edits**, at the top of the view, folds the steps away when the list gets long.

To try a second direction and keep the first, see [branched history](/kb/branched-history).

## Scope: what it can see and change {#access}

Every chat has a scope: how much of your work it can see and change. Where you start the chat decides it, and the label under the chat's name in the list tells you which it has.

| Scope | It can see and change | How to get it | Label |
|---|---|---|---|
| **Asset** | One asset. For a vector, that includes any vectors placed inside it | Start the chat from the asset's tab | **Asset** or **Redraw**, then the asset's name |
| **Project** | The project and all its assets | Start the chat from the project's canvas | **Project** |
| **App** | All your projects | Choose **Grant app-wide access** for a project chat | **App-wide** |

**Use the smallest scope that covers the job.** An asset chat can't touch your layout or your other assets, so it suits redrawing one illustration. To place the result, or to match it to something else on the page, start a chat from the project.

An asset can be used in several places, and a change to it shows in all of them. That goes for vectors placed inside it too.

To give a project chat more, choose **…** beside it in the list:

- [**Grant read-only access to…**](#reference) lets it look at another project without changing it.
- **Grant app-wide access** lets it work across all your projects. **Restrict to original project** takes that back.
- [**Fork into new project…**](#fork) carries the conversation on in a new project.

These aren't offered for an asset chat, which stays with its asset.

An agent may stop and ask before it does something. Read the request and choose whether to allow it.

What you write, and the artwork the agent looks at, goes to OpenAI or Anthropic. See [what leaves your computer](/kb/set-up-agents#privacy).

### Use another project as a reference {#reference}

Read-only access is for work that should follow something you've already made, such as a brand identity. The agent can look at the other project's artboards and read its exact colours and fonts, but it can't edit it.

1. Choose **…** beside the chat and pick **Grant read-only access to…** from the menu.
2. Choose **Add reference** and pick a project. You can add more than one. Then choose **Apply**.
3. Name the project in your message:

> Make a poster for the spring menu. Match the colours and type in our Brand identity project.

To take the access back, open the same window and remove the project from the list, then choose **Apply**. If you're starting a new project with a message to an agent, **Add reference** is there too.

### Carry on in a new project {#fork}

Sometimes a chat leads to a second piece of work: the logo is settled, and now you want the packaging. **Fork into new project…** gives that work its own file, and the agent still knows everything you've discussed.

1. Choose **…** beside the chat and pick **Fork into new project…** from the menu.
2. Name the project, choose its size and choose **Create**.
3. Say what to make next.

- **The conversation comes along, and the artwork doesn't.** The new project starts empty.
- **The agent can still look at the first project,** with read-only access, so "use the logo we made" works. It can look at any projects you'd added as references, too.
- **The first project and its chat stay as they were.**

To try another direction in the same project, use **Fork thread** in the same menu, or **Fork chat** under a reply.

## Where to go next

- [Find your way around the editor](/kb/the-editor), to finish by hand what the agent started
- [Agent problems](/kb/troubleshooting#agents)
- [Use Stylus from Claude Code, Codex or VS Code](/kb/external-agents)
