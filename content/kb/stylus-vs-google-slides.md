---
title: "Stylus or Google Slides: which to use for your slides"
description: "How Stylus compares with Google Slides for shapes, diagrams, charts, type and AI, what each one can't do, and how to use the two together."
section: using
order: 12
published: 2026-12-30
---

Both can make a deck. Google Slides is a presentation app: you write, present and share in one place. Stylus is a design app with slide-sized artboards, so it gives you more control over how each slide looks.

- **Choose Google Slides** to work on a deck with other people, or to present with notes and animations.
- **Choose Stylus** when the graphics matter most: diagrams, illustrations, custom type, or a deck that has to match a brand.
- **Use both** by [designing in Stylus and presenting from Slides](#together).

## Graphics compared {#graphics}

For everyday slide graphics, you'll find what you need in either. Stylus goes further when you want to draw or shape something yourself.

| | Google Slides | Stylus |
|---|---|---|
| **Text, lists and tables** | Yes | [Yes](/kb/typography) |
| **Theme colours and fonts** | Yes | [Yes](#theme), as named colours and text styles |
| **Arrows that stay connected** | Yes | [Yes](/kb/shapes-and-connectors#connect) |
| **Charts** | Yes, linked to Google Sheets | [Yes](/kb/charts-and-tables), from numbers you type, paste or import as CSV |
| **Ready-made shapes and diagrams** | A large menu, and diagram templates | Rectangle and ellipse. [Ask an agent](#diagrams) for the rest |
| **Combine shapes** | No | [Yes](/kb/geometry#combine), and the originals remain editable |
| **Gradients** | Preset and custom | [Linear, radial and mesh](/kb/gradient-tool) |
| **Drop shadow** | Yes | [Yes](/kb/effects-and-masks#shadow) |
| **Crop an image to a shape** | Yes | [Yes](/kb/arrange-and-transform#clip), and [masks that fade](/kb/effects-and-masks#masks) |
| **Shrink text to fit its box** | Yes | [Yes](/kb/typography#fit) |
| **Wrap text to a shape's outline** | No | [Yes](#type), in a circle or an ellipse |
| **Text on a curve** | With an add-on | [Yes](/kb/distort#text-on-path), and you can retype it |
| **Bend artwork and text** | No | [Yes](/kb/distort#warp) |
| **Turn an image into editable shapes** | No | [Yes](/kb/set-up-vtracer), with VTracer |
| **Open an SVG** | Not directly | Yes, and AI, EPS and PDF files |

## More control over type {#type}

Google Slides covers headings, bullets and body text, and it can [shrink text to fit](https://support.google.com/docs/answer/10364036?hl=en). Stylus goes further, as you'd expect from a design app:

- **Text that follows a shape.** Type in a circle or an ellipse, and each line is as wide as the shape is at that height. Resize the shape and the words wrap again.
- **Text on a path.** Draw any curve and [run text along it](/kb/distort#text-on-path). Choose whether the letters turn with the curve, stay upright or lean like a ribbon.
- **Text that bends.** [Warp](/kb/distort#warp) a title into an arch, a flag or a bulge.
- **Limits on shrinking.** Set the [smallest size](/kb/typography#fit) the text may reach, so it stays readable.
- **Spacing in one panel.** Set the [space between letters, words and paragraphs](/kb/typography#spacing), and the indent of a first line.

![Justified text, text that shrinks to fit its box, and text that wraps to the edge of a circle](/demos/typography.mp4 "Make the box or the circle smaller, or type more, and the text adjusts.")

You can still retype the words after any of these.

## Keep a deck consistent {#theme}

Every Stylus project has a theme. Choose **Format → Edit theme…** to see it:

- **Colours** are named, such as your brand's main colour. Change one, and everything using it changes with it, on every slide.
- **Text styles** hold a font, size, weight and spacing under one name. Change the heading style once, and the text using it follows.

A logo works the same way: place it as an [asset](/kb/the-editor#assets), and editing the asset updates it on every slide.

## Diagrams without a shape menu {#diagrams}

Google Slides has a long menu of ready-made shapes: stars, callouts, flowchart symbols, block arrows. Stylus doesn't. It has a rectangle, an ellipse, lines, arrows and the [Pen](/kb/pen-and-pencil).

With an [agent](/kb/work-with-an-agent), you describe the diagram and it draws the shapes for you. You aren't limited to what's in a menu, either:

> Draw a flowchart of our refund process: request, check the order, then a decision diamond, "Within 30 days?" Yes leads to refund, no leads to store credit. Use connected arrows.

> Draw a funnel with four stages: visitors, sign-ups, trials, customers. Use the theme colours.

What you get is ordinary shapes and text. Move a box, retype a label or change a colour yourself, and connected arrows follow.

![Shapes joined by arrows, which follow as the shapes are moved](/demos/connectors.mp4 "Move a shape and its arrows come along.")

If you'd rather not use an agent, and your diagram needs a lot of standard symbols, Google Slides is quicker.

## AI in each {#ai}

Both can turn a prompt into slides you can edit.

- **Google Slides has Gemini.** It can [generate a whole presentation](https://support.google.com/docs/answer/17111393?hl=en), using files from your Drive and matching the style of another deck. You need an eligible Google Workspace or Google AI plan. At the time of writing it works on a computer, in English only.
- **Stylus has Codex or Claude,** through [your own account](/kb/set-up-agents) with OpenAI or Anthropic. The agent can lay out slides, draw diagrams and illustrations, and edit one object you've selected. Every step it takes is [in the history](/kb/branched-history), so you can go back or try another direction.

In Google Slides, check which feature you're using. **Help me visualize** makes [an image of a slide](https://support.google.com/docs/answer/16443280?hl=en), and you can't edit the text in an image.

## What Stylus doesn't do {#missing}

Google Slides is the better choice if you need any of these:

- **Google Drive.** Stylus projects are files on your computer. There's no link to share, and no charts that update from Google Sheets.
- **Working together.** Two people can't edit a Stylus project at the same time, or leave comments on it.
- **Presenting.** Stylus has no slideshow, presenter view or speaker notes.
- **Animations and transitions.**
- **Slide layouts.** Stylus has no title or two-column layouts to fill in. Duplicate a finished [artboard](/kb/artboards) and change what's on it.
- **PowerPoint files.** Stylus can't open or export them.

## Make a deck in Stylus {#make}

1. Choose **New project**, then **Slides**, and pick **16:9** or **4:3**.
2. Design your slides. Each one is an [artboard](/kb/artboards), and you can see them all side by side.
3. Export a **PDF**. It has one page for each artboard, and you can present it full screen from any PDF viewer.

## Use them together {#together}

You don't have to pick one for the whole deck. Design the slides that need it in Stylus, and keep the rest in Google Slides.

- **For a whole slide,** export the artboard as a PNG, with **DPI scale** at 200% or more so it's sharp on a large screen. Then set it as the [background of a slide](https://support.google.com/docs/answer/1705254?hl=en). Add your notes and any editable text in Google Slides.
- **For a diagram, icon or logo,** give it an artboard of its own and export a PNG with a transparent background. Then place it like any other image.

Text in a PNG can't be edited in Google Slides, so keep the Stylus project. To change a word, edit it there and export again.

## Common questions {#questions}

### Can I open a Google Slides deck in Stylus? {#open}

Not directly. In Google Slides, download the slide you want as an SVG, or the deck as a PDF, and open that in Stylus. You'll get the artwork, but expect to tidy the text, and don't expect charts to keep their numbers.

### Is Stylus a replacement for Google Slides? {#replace}

For designing slides, it can be. For writing a deck with your team and presenting it, no.

### Do I need an agent to use Stylus? {#agent}

No. [The editor](/kb/the-editor) works without one. You'd draw your own diagrams, as in any design app.

## Where to go next

- [Typography](/kb/typography)
- [Shapes, lines and arrows](/kb/shapes-and-connectors)
- [Charts and tables](/kb/charts-and-tables)
- [Work with an agent in Stylus](/kb/work-with-an-agent)
