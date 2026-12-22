---
title: Set up Codex and Claude in Stylus
description: "Connect Codex or Claude Code to Stylus: install it, sign in, add the Claude adapter and Node.js, and understand each status in Settings."
section: setup
order: 3
published: 2026-12-21
---

An agent in Stylus is **Codex**, from OpenAI, or **Claude**, from Anthropic. Stylus uses the copy installed on your computer and the account you're signed in to there. There's no separate Stylus subscription for it, and your use counts towards your own plan.

For the difference between them, see [Codex or Claude](/kb/codex-vs-claude). You need only one.

## What an agent needs {#needs}

| | Codex | Claude |
|---|---|---|
| **The agent itself** | Codex, installed and signed in | Claude Code, installed and signed in |
| **Adapter**, which connects it to Stylus | Included | Install once from Stylus, about 50 MB |
| **Node.js 22 or newer**, which it runs on | Found on your computer, or downloaded by Stylus | The same |
| **For making images** | Built in | A [local image model](/kb/local-image-models) |
| **For turning images into vectors** | [VTracer](/kb/set-up-vtracer) | [VTracer](/kb/set-up-vtracer) |

## Set up Codex {#codex}

1. Install Codex by following [OpenAI's guide](https://developers.openai.com/codex/cli).
2. Run `codex` in a terminal and sign in with your ChatGPT account.
3. In Stylus, open **Settings → Agents → Codex** and choose **Refresh**. It should say "Signed in".

If you use the Codex extension in VS Code or Cursor, Stylus can use the copy that comes with it, so you may already be set up. Check the status before installing anything.

If Codex is installed but signed out, a chat in Stylus shows a **Sign in with ChatGPT** button, which does the same job.

## Set up Claude {#claude}

1. Install Claude Code by following [Anthropic's guide](https://code.claude.com/docs/en/setup).
2. Run `claude` in a terminal and follow the prompts to sign in. You need a paid Claude plan or an Anthropic Console account.
3. In Stylus, open **Settings → Agents → Claude** and choose **Install the Claude adapter**.
4. Choose **Refresh**. It should say "Signed in".

## Node.js {#node}

Agents run on Node.js, a free tool that many computers already have. Stylus looks for version 22 or newer, first on your computer and then inside VS Code or Cursor.

If it finds none, open **Settings → Agents → Node.js** and choose the download button.

## Check the status {#status}

The last step of the **Welcome** dialog and **Settings → Agents** both show where things stand.

![The Agents step of the Welcome dialog, with Codex and Claude installed and signed in](/kb/images/welcome-4-agents.webp "Everything ready: each agent (1), the Claude adapter (2) and Node.js (3).")

| Status | What to do |
|---|---|
| **Signed in** | Nothing. It's ready. |
| **Signed out** | Run `codex` or `claude` in a terminal and sign in, then choose **Refresh**. |
| **Executable not found** | Stylus can't find the agent. Install it, or [tell Stylus where it is](#path). |
| **Adapter not installed** | Choose **Install the Claude adapter**. |
| **Could not check login**, **Login check timed out** | Choose **Refresh**. If it stays, run the agent in a terminal to see whether it starts there. |

### If Stylus can't find the agent {#path}

Stylus looks in the usual places. If yours is somewhere else, find it by running this in a terminal:

```sh
which codex
```

Use `which claude` for Claude. On Windows, use `where.exe` in place of `which`. Then paste the answer into **Executable path** in **Settings → Agents**, under the tab for that agent.

## Choose which one Stylus uses {#defaults}

**Settings → Agents → Default models** has two choices: one for **Project chats**, and one for **Image edits**, which are the **Edit Image with Agent** and **Redraw with Agent** buttons. You can use a different agent for each.

If you don't choose, Stylus uses Codex when it's available and Claude otherwise. You can also pick for each new chat, from the menu under the message box.

## What leaves your computer {#privacy}

What you write to an agent, and the artwork it looks at to answer you, goes to OpenAI or Anthropic under your account with them. Tracing with VTracer and generating with a local model happen on your computer.

## Where to go next

- [Work with an agent in Stylus](/kb/work-with-an-agent)
- [Agent problems](/kb/troubleshooting#agents)
- [Use Stylus from Claude Code, Codex or VS Code](/kb/external-agents), to go the other way round
