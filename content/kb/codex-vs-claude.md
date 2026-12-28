---
title: "Codex or Claude: which to use in Stylus"
description: "The practical difference between Codex and Claude in Stylus: how each makes images, where they run, what to install, and which one suits your work."
section: setup
order: 4
published: 2026-12-21
---

Both can design with you in Stylus. They see the same canvas, use the same editing tools, and every change either one makes can be undone. The practical difference is how they make **images**.

- **Codex has image generation built in.** It uses OpenAI's GPT Image, which runs in OpenAI's cloud.
- **Claude has no image generator of its own.** In Stylus it uses a [local image model](/kb/local-image-models), which runs on your computer.

## At a glance {#at-a-glance}

| | Codex | Claude |
|---|---|---|
| **Made by** | OpenAI | Anthropic |
| **Account** | ChatGPT | A paid Claude plan, or Anthropic Console |
| **Makes images with** | GPT Image by default, or a local model if you ask | A local model |
| **Images are made** | In OpenAI's cloud | On your computer |
| **Counts towards your plan** | Chat and images | Chat only |
| **Extra setup in Stylus** | None | The Claude adapter, and an image model if you want to generate images |
| **Disk space for images** | None | About 5 GB for the recommended model |
| **Draws and edits vectors directly** | Yes | Yes |
| **Traces images with VTracer** | Yes | Yes |

## Choose Codex if {#choose-codex}

- You want to explore ideas as generated images first, such as [logo directions](/kb/chatgpt-logo-design), illustrations or photo-like scenes.
- Your computer is short on memory or disk space.
- You want less to set up.

Images use up a Codex plan's limits faster than text does. If you're making many, keep an eye on your usage, or ask Codex to use the local model: "Use FLUX.2 Klein for this one."

## Choose Claude if {#choose-claude}

- Your work is mostly layout, type, diagrams and vector shapes, where no image needs generating.
- You'd rather have images made on your own computer, with no limit on how many.
- You already use Claude.

To generate images with Claude, install **FLUX.2 klein 4B** first. Without a model, Claude can still draw and edit vectors, but it can't make or repaint an image.

## Drawing isn't the same as generating {#drawing}

An agent can make artwork in two ways:

1. **Draw it.** The agent places shapes, paths and text on the canvas, much as you would. The result is vector from the start. This suits diagrams, layouts, icons and lettering set in a font.
2. **Generate and trace it.** An image model makes an image, and [VTracer](/kb/set-up-vtracer) turns it into shapes. This suits illustration, texture and hand-drawn lettering.

Codex and Claude can both do the first with nothing extra installed. They differ only in the second. Say which you want if it matters: "Draw this with simple shapes, don't generate an image."

## Privacy {#privacy}

With either one, your messages and the artwork the agent looks at go to its maker. With Codex, images are made there too, including from any reference images you give it. With Claude, the generating happens on your computer, though Claude may look at the result to check it.

If a project has to stay on your computer entirely, work without an agent. The editor, VTracer and the local model's **Generative fill** and **Extract subject** don't need one.

## Use both {#both}

You don't have to settle on one. In **Settings → Agents → Default models**, you can use one for **Project chats** and the other for **Image edits**. You can also run two chats on the same project, one with each. A chat stays with the agent it started with, so to switch, start a new one.

## Where to go next

- [Set up Codex and Claude in Stylus](/kb/set-up-agents)
- [Work with an agent in Stylus](/kb/work-with-an-agent)
