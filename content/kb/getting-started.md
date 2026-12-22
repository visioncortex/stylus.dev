---
title: Getting started with Stylus
description: Install Stylus, understand what VTracer, image models and agents each do, set up only the parts you need, and start your first project.
section: start
order: 1
published: 2026-12-21
---

Stylus is a vector design app that you can share with an AI agent. You draw, set type and arrange pages by hand, as in any vector editor, and you can ask Codex or Claude to work on the same canvas with you.

The editor works as soon as it's installed. Three optional parts add to it: VTracer, a local image model, and an agent. This guide explains what each one is for and how to set it up.

## The parts of Stylus {#parts}

| Part | What it does | Where it runs | What it needs |
|---|---|---|---|
| **Editor** | Drawing, text, layout, effects, charts, export | Your computer | Nothing else |
| **VTracer** | Turns a raster image into editable vector shapes | Your computer | A free account, to activate it |
| **Local image model** | Makes new images, fills in part of a photo, cuts out a subject | Your computer | A download, and enough memory |
| **Agent** | Follows your instructions: plans, draws, edits, and uses the other parts for you | Codex runs with OpenAI, Claude with Anthropic | Codex or Claude Code installed, and your own account with them |

One way to think of it: an image model *makes* an image, VTracer *turns it into shapes* you can edit, and the agent is the one *deciding what to do next*. You can do every step yourself, or ask the agent to.

### Which parts do you need? {#which-parts}

- **Drawing and layout by hand:** just the editor.
- **Turning logos, sketches or scans into vectors:** add VTracer.
- **Generative fill, Extract subject, or making images without sending them to a cloud service:** add a local image model.
- **Designing by conversation, with Codex:** add Codex. It has image generation built in, so a local model is optional. Add VTracer to turn what it generates into vectors.
- **Designing by conversation, with Claude:** add Claude Code. Add a local image model too if you want Claude to generate images, and VTracer to turn them into vectors.

If you haven't picked an agent, read [Codex or Claude: which to use in Stylus](/kb/codex-vs-claude).

## 1. Install Stylus {#install}

[Download Stylus](/#download) for macOS, Windows or Linux, install it and open it. The first time, a **Welcome** dialog takes you through four steps: Account, VTracer, Local Models and Agents.

![The first step of the Welcome dialog, with buttons to sign in with Google or Microsoft](/kb/images/welcome-1-account.webp "Sign in (1), go to any step from the list (2), or skip what you don't need (3).")

You can skip any step. Everything here is also in **Settings**, the gear at the bottom left of the window, so nothing is lost by coming back later.

## 2. Sign in to your account {#account}

Choose **Sign in with Google** or **Sign in with Microsoft**. Your browser opens; finish there, then return to Stylus. If you're new, this creates a free account.

You need the account to activate VTracer. The editor, the image models and the agents work without it. This account is separate from the ones you use for Codex and Claude, which you sign in to in step 5.

## 3. Activate VTracer {#vtracer}

Choose **Activate VTracer**. Stylus starts a free trial on this device and downloads the tracing engine. When it's done, the dialog says "VTracer is active on this device."

![The VTracer step of the Welcome dialog, reading: VTracer is active on this device](/kb/images/welcome-2-vtracer.webp "A tick beside a step in the list means that part is ready.")

If tracing is new to you, [here is what it does](/kb/what-are-raster-and-vector-graphics#vectorization). See [Set up VTracer in Stylus](/kb/set-up-vtracer) for tracing your first image, engine versions and using VTracer on a second computer.

## 4. Install a local image model {#models}

Skip this step if you plan to use Codex and don't need **Generative fill** or **Extract subject**.

Otherwise, install **FLUX.2 klein 4B**, the one with the star. It's a 5.1 GB download, uses about 5–6 GB of memory while it works, and powers every image feature in Stylus.

![The Local Models step, listing image models with their download size and memory use](/kb/images/welcome-3-local-models.webp "The recommended model has a star (1). Install starts the download (2); under each name is its size and the memory it needs.")

Stylus asks you to accept the model's licence before it downloads. The other models are compared in [Local image models in Stylus](/kb/local-image-models).

## 5. Connect an agent {#agents}

Stylus doesn't come with an agent. It works with the **Codex** or **Claude Code** already on your computer, signed in as you, and your use counts towards your own plan with OpenAI or Anthropic. You need one of them; you can have both.

Install it by following the maker's own guide, which has the current steps for macOS, Windows and Linux. You may need to paste a line into a terminal: on a Mac, that's the **Terminal** app; on Windows, **PowerShell**.

### Codex {#codex}

Follow [OpenAI's guide to installing Codex](https://developers.openai.com/codex/cli), and sign in with your ChatGPT account when it asks.

### Claude {#claude}

Follow [Anthropic's guide to installing Claude Code](https://code.claude.com/docs/en/setup), and sign in when it asks. Claude Code needs a paid Claude plan or an Anthropic Console account.

Claude needs one more piece. Back in the Welcome dialog, choose **Install the Claude adapter**, a small add-on (about 50 MB) that connects Stylus to Claude. The one for Codex is already included.

### Check that it's ready {#check-agents}

![The Agents step showing Codex and Claude installed and signed in, the agent adapter installed, and Node.js found](/kb/images/welcome-4-agents.webp "Codex and Claude (1), the Claude adapter (2) and Node.js (3). Open Settings (4) goes to the full agent settings.")

- **Codex** or **Claude** should say "Installed · Signed in" (1).
- For Claude, **Agent adapter** should say "Installed" (2).
- **Agent runtime** should show a version of Node.js, a free tool that agents run on (3). If it doesn't, choose the download button there and Stylus gets it for you.

Something else showing? [Set up Codex and Claude in Stylus](/kb/set-up-agents) explains each status and how to fix it.

## 6. Take the tour {#tour}

Choose **Done** and Stylus opens the **Stylus Tour**, a sample project with twelve artboards. Each covers one thing, such as curves, text or charts, with something to try at the bottom. It's a real project, so change anything you like.

![The Stylus window with the Stylus Tour open, showing twelve artboards](/kb/images/stylus-tour.webp "Views (1) open in the panel beside them (2). Tools (3) float over the canvas. The toolbar (4) changes with what you select, and the button on the right (5) opens the panels for editing it. Account and Settings are at the bottom left (6).")

Open it again at any time from **Help → Open Stylus Tour**. On Windows and Linux, the menus are behind the **≡** button at the top of the window.

## 7. Make something {#first-project}

Try one of these first:

- **Trace an image.** Make a new project with **File → New project** and drop in a logo or a drawing. Open **Assets** on the left, double-click the image, and choose **Vectorize with VTracer**.
- **Ask an agent.** Choose **Agents** on the left, then **+**, and describe what you want: "Draw a badge for a cycling club with a mountain behind a wheel." You can keep working while it does.
- **Draw it yourself.** Press **P** for the Pen, **T** for a text box or **M** for a rectangle.

If you don't like what an agent did, undo it, the same way you'd undo your own work.

## If something isn't working {#help}

- **Codex or Claude isn't found, or says "Signed out":** [agent problems](/kb/troubleshooting#agents)
- **VTracer won't activate or trace:** [VTracer problems](/kb/troubleshooting#vtracer)
- **Generative fill or Extract subject is greyed out:** [image model problems](/kb/troubleshooting#models)

## Where to go next

- [Work with an agent in Stylus](/kb/work-with-an-agent): giving good instructions, pointing at things, and undoing
- [Find your way around the editor](/kb/the-editor): every tool and panel, with its own page
- [Use Stylus from Claude Code, Codex or VS Code](/kb/external-agents): if you already work in one of those
