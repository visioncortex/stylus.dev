---
title: Use Stylus from Claude Code, Codex or VS Code
description: "Let an agent outside Stylus open, edit and export your projects: install the stylus command, connect Claude Code, Codex or VS Code, and test it."
section: setup
order: 5
published: 2026-12-21
---

You can talk to an agent [inside Stylus](/kb/work-with-an-agent). You can also go the other way: stay in Claude Code, Codex or VS Code, and let the agent there work in Stylus. That's handy when the artwork belongs to something else you're building, such as the icons for an app or the diagrams in a report.

The link between them is a small command called `stylus`. It uses MCP, a common way for agents to use other apps, so most agents that support MCP can connect.

## Inside or outside? {#which}

| | Chat inside Stylus | Agent outside Stylus |
|---|---|---|
| **Good for** | Designing, with the canvas in front of you | Artwork that's part of a wider task |
| **Can see** | The project it was started in | All your Stylus projects |
| **Draw, edit, arrange, export** | Yes | Yes |
| **VTracer** | Yes | No |
| **Local image models** | Yes | No |
| **Works with your other files** | Only what you attach | Yes, as that app allows |

If you need tracing or a local model, do that part in a chat inside Stylus. An outside agent can still place an image file into a project, including one it made with its own tools.

## 1. Install the `stylus` command {#install}

1. In Stylus, choose **Help → Install "stylus" Command…**. On Windows and Linux, the menu is behind the **≡** button at the top of the window.
2. If your computer asks for your password, enter it. This happens when the command has to go in a shared folder.
3. Open a new terminal window and check that it works:

```sh
stylus --version
```

You should see a version number. If the terminal says the command isn't found, see [below](#not-found).

You need to do this once on each computer.

## 2. Connect your agent {#connect}

### Claude Code {#claude-code}

Run this once in a terminal:

```sh
claude mcp add --scope user stylus -- stylus mcp
```

`--scope user` makes Stylus available in every folder you work in, not only the current one. Start a new session, then type `/mcp` to see that **stylus** is connected.

The same setup is used by Claude Code in VS Code and by local sessions in the Claude desktop app's Code tab. Anthropic's [MCP guide](https://code.claude.com/docs/en/mcp) has the other options.

### Codex {#codex}

Run this once in a terminal:

```sh
codex mcp add stylus -- stylus mcp
```

Start a new session, then type `/mcp` to see it in the list. The Codex extension for VS Code and the ChatGPT desktop app share this setup when they use Codex on the same computer. OpenAI's [MCP guide](https://developers.openai.com/codex/mcp) has the other options.

If you'd rather edit the settings file, add this to `~/.codex/config.toml`:

```toml
[mcp_servers.stylus]
command = "stylus"
args = ["mcp"]
```

### VS Code {#vs-code}

If you use the Claude Code or Codex extension, follow the steps for that agent above. For Copilot in VS Code:

1. Open the Command Palette and run **MCP: Add Server**.
2. Choose **Command (stdio)**.
3. For the command, enter `stylus mcp`.
4. For the name, enter `stylus`.
5. Choose **Global**, so it works in every workspace.

VS Code asks whether you trust the server before starting it. Its menus change often, so if yours look different, follow [VS Code's own guide](https://code.visualstudio.com/docs/copilot/customization/mcp-servers).

### Other agents {#others}

Any agent that can start a local MCP server will do. Give it the command `stylus` with the argument `mcp`. Many use a settings file like this:

```json
{
  "mcpServers": {
    "stylus": {
      "command": "stylus",
      "args": ["mcp"]
    }
  }
}
```

## 3. Try it {#try}

Start with something that changes nothing:

> List my Stylus projects.

If Stylus is closed, it opens at this point. Then ask for something you can see:

> Make a new Stylus project called "Icons". Draw a set of four simple weather icons in one colour, each on its own 64 × 64 artboard.

Keep Stylus open beside your agent and watch it work. When you're happy with it:

> Export each artboard as an SVG into this folder.

## What an outside agent can do {#can-do}

- Find, open, close and create projects, and import SVG files
- Look at a project: its objects, its text, and images of any part of it
- Draw and edit, place image files, and save checkpoints
- See what you've selected, and highlight or mark things on the canvas for you
- Export to SVG, XSVG, PNG, WebP, JPEG and PDF

It can't delete a project.

## Stay in control {#control}

- **It can reach every project.** A chat inside Stylus sees one project unless you allow more; an outside agent can open any of them. Name the project you mean.
- **Changes can be undone.** Its edits show up in **History** under the agent's name, and undo works on them like any other.
- **It keeps its other abilities.** Claude Code and Codex may also be able to read files and run commands on your computer. That's set by the permissions in those apps, not by Stylus.

## If it doesn't work {#problems}

### "Command not found" {#not-found}

Open a new terminal window first, since windows that were already open don't notice the new command. If it's still missing, choose **Help → Install "stylus" Command…** again.

If it works in a terminal but not in your agent, quit the agent's app completely and open it again.

### The agent doesn't mention Stylus {#not-listed}

Agents load their connections when a session starts, so start a new one. If it's still missing, check that it was added:

```sh
claude mcp list
```

For Codex, use `codex mcp list`.

### "Stylus is not running" {#not-running}

Stylus normally opens by itself. If yours was set up with `--no-launch`, it won't, so open Stylus and ask again.

### Stylus was slow to open, or didn't answer {#slow}

If the message says nothing ran, ask again. If it says the change **may** have run, look at the project before you repeat it. A dialog left open in Stylus can also hold things up, so close it and try again.

## Remove it {#remove}

```sh
claude mcp remove --scope user stylus
```

For Codex, use `codex mcp remove stylus`.

## Where to go next

- [Work with an agent in Stylus](/kb/work-with-an-agent)
- [What is agentic vector editing?](/kb/what-is-agentic-vector-editing)
