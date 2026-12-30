---
title: Troubleshooting Stylus
description: "Fix common Stylus problems: agents that aren't found or signed in, VTracer that won't activate, greyed-out image tools, and failed downloads."
section: setup
order: 6
published: 2026-12-21
updated: 2026-12-30
---

Find the message or the problem you're seeing. Most fixes are in **Settings**, the gear at the bottom left of the window.

## Which part is it? {#which-part}

| What isn't working | Look at |
|---|---|
| The agent won't start, isn't found or is signed out | [Agents](#agents) |
| Claude chats fine but can't make an image | [Image models](#models) |
| **Vectorize with VTracer** fails | [VTracer](#vtracer) |
| **Generative fill**, **Extract subject** or **AI upscale** is greyed out | [Image models](#models) |
| Claude Code, Codex or VS Code can't reach Stylus | [External agents](/kb/external-agents#problems) |

## Agents {#agents}

### "Executable not found", or "No agents available" {#agent-not-found}

Stylus can't find Codex or Claude Code on your computer.

1. In a terminal, run `codex --version` or `claude --version`. If that fails, [install it](/kb/set-up-agents).
2. If it works there, open **Settings → Agents** and choose **Refresh**.
3. If it's still missing, [tell Stylus where it is](/kb/set-up-agents#path).

The Claude desktop app and claude.ai aren't the same as Claude Code. Stylus needs Claude Code itself.

### "Signed out" {#signed-out}

- **Codex:** choose **Sign in with ChatGPT** in the chat, or run `codex` in a terminal and sign in.
- **Claude:** run this in a terminal, then start the chat again:

```sh
claude auth login
```

Signing in to Stylus doesn't sign you in to Codex or Claude. They're separate accounts.

### "Install the Claude agent adapter" {#adapter}

Open **Settings → Agents → Claude** and choose **Install the Claude adapter**. It downloads about 50 MB, so you need to be online. Codex doesn't need this step.

### "Node.js 22 or newer is required" {#node}

Open **Settings → Agents → Node.js** and choose the download button. If you already have Node.js, it's an older version. Stylus can use a newer one beside it.

### The agent takes too long to start, or disconnects {#agent-timeout}

1. Check that you're online.
2. Choose **Reconnect** in the chat, or start a new one.
3. Run `codex` or `claude` in a terminal and send it a message. If it fails there too, the problem is with your account, your plan's limit or the service.
4. Quit Stylus and open it again.

Your artwork is safe when an agent stops partway. To take back a half-finished change, use **Undo**, or choose the last step before it in [**History**](/kb/branched-history).

### Claude can't generate an image {#claude-pictures}

Claude uses a local image model for this, and none is installed. Install **FLUX.2 klein 4B** in **Settings → Generative Models**. See [Codex or Claude](/kb/codex-vs-claude).

### The agent can't find something you can see {#agent-access}

A chat only sees [the asset or project it was started in](/kb/work-with-an-agent#access). If you started it from an asset's tab, start another from the project's canvas. To let a project chat look at another project, choose **…** beside the chat in the list, then **Grant read-only access to…**. If it's in the same project, select it or [mark it on the canvas](/kb/work-with-an-agent#point).

## Your work {#work}

### Stylus or the computer crashed {#crash}

Open the project again. Every edit is saved as you make it, so your work and its history are still there.

### An earlier version isn't in History {#missing-version}

It hasn't been deleted. Side branches without a checkpoint are hidden when you open a project again, and [an agent can find them for you](/kb/branched-history#hidden).

## VTracer {#vtracer}

### "The VTracer engine is not installed" {#engine-missing}

1. Open **Account**, at the bottom left, and sign in.
2. Open **Settings → VTracer** and choose **Install**.

### "An active VTracer license is required" {#license}

Your trial has ended, or this computer isn't activated. If the trial has ended, open **Account → VTracer** and choose **Renew trial**. If you haven't activated yet, open **Settings → VTracer** and choose **Install**. If you've run out of devices, [release one you don't use](/kb/set-up-vtracer#devices).

### "Trial approval pending" {#pending}

Your request has been sent and hasn't been approved yet. You can use the rest of Stylus while you wait.

### "Account access is unavailable", or it can't read the license {#account}

Check that you're online and choose **Refresh**. If it stays, sign out, then sign in again.

### Sign-in doesn't finish {#sign-in}

Sign-in happens in your browser. Look for a tab waiting for you there, finish, then return to Stylus. If the tab is gone, start again from **Account**.

### The trace fails or looks wrong {#bad-trace}

- Turn off **Use GPU acceleration when available** in **Settings → VTracer** and try again.
- If the result is messy, start with a larger or cleaner image. See [getting a better trace](/kb/set-up-vtracer#better-trace).

## Image models {#models}

### Generative fill, Extract subject or AI upscale is greyed out {#greyed-out}

Rest the pointer on the button to see why. It's usually one of these:

- **No FLUX.2 klein model is installed.** These tools don't work with the other models. Install one in **Settings → Generative Models**.
- **The wrong size is chosen.** The menu at the top of that page must name the one you've installed, 4B or 9B.
- **The runtime is missing.** Open the **Runtime** tab on the same page and choose **Install**.

### There's no Generative fill button {#no-fill}

It appears once you've selected an area. Open the image from **Assets**, brush over what you want to change, then drag a box around it with the selection tool.

### A download fails or stops {#download}

Check that you're online and have room for the model, which can be several gigabytes. Then choose **Install** again.

### Generating is very slow, or fails partway {#slow-model}

The model probably needs more memory than is free. Close other large apps, or switch to a [smaller model](/kb/local-image-models#which). FLUX.2 klein 9B needs about 20 GB by itself.

### "Unavailable on this platform" {#platform}

That model or runtime doesn't support your computer. You can still make images with Codex, which does it in the cloud.

## Still stuck? {#stuck}

1. Choose **Help → Check for Updates…**. Your problem may already be fixed.
2. To go through setup again, turn on **Show onboarding on startup** in **Settings → General** and reopen Stylus.
3. Ask in [Stylus Discussions](https://github.com/visioncortex/stylus/discussions) on GitHub. Include your system, your Stylus version and the exact message. It's public, so leave out private artwork and account details.
