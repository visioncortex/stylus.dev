---
title: What is agentic vector editing?
description: "Agentic vector editing is when an AI agent works directly on shapes, paths and text. Why vectors suit agents, and the two ways an agent makes them."
section: concepts
order: 2
published: 2026-12-21
---

**Agentic vector editing is when an AI agent changes vector artwork directly:** its shapes, curves, colours and text, one object at a time. You ask for a change in words, and it edits the drawing rather than replacing it with a new image.

It's one part of [agentic graphic design](/kb/what-is-agentic-graphic-design), and the part that makes the results easy to keep working on.

## Vectors, briefly {#vectors}

A photo is a grid of coloured dots, called pixels. Enlarge it and the dots show. A vector drawing is a list of shapes: a circle here, a curve there, this one filled with blue. It stays sharp at any size, and each shape can be changed alone. Logos, icons, diagrams and most print work are vectors. There's more in [What are raster and vector graphics?](/kb/what-are-raster-and-vector-graphics)

## Why vectors suit an agent {#why}

- **Everything has a name and a place.** An agent can find "the blue circle in the header" and change only that.
- **Small changes stay small.** Recolouring a logo changes a colour and nothing else. Asking an image model for the same thing often alters the rest of the image too.
- **It can be exact.** "Line these up, 24 pixels apart" has a right answer, and an agent can measure it.
- **You can continue by hand.** You get the same shapes you'd have drawn, so there's nothing to rebuild.

## Two ways an agent makes vectors {#two-ways}

| | Draw it | Generate and trace it |
|---|---|---|
| **How** | The agent places shapes, paths and text itself | An image model makes an image, then a tracer turns it into shapes |
| **Best for** | Icons, diagrams, layouts, charts, simple marks | Characters, illustration, hand lettering, texture |
| **You get** | A few clean, organised shapes | Many shapes that follow the image closely |
| **Watch for** | Complex drawings can look stiff | More to tidy up, and lettering becomes outlines rather than text |

Good work often mixes the two: a traced illustration, with type and layout drawn around it. In Stylus, the tracing is done by [VTracer](/kb/set-up-vtracer). The image comes from Codex's own image generation or a [local image model](/kb/local-image-models).

![An agent redraws a cat illustration in a jumping pose, and the result is vector shapes](/demos/redraw-with-agent.mp4 "“Make this cat jump.” The agent makes a new pose, then traces it, so the result can still be edited.")

## Typography {#typography}

Type is a big part of most designs, and it's where vectors help most. The words stay words. You can correct a date, change the typeface or translate a headline without redrawing anything. In a generated image, lettering is only pixels.

There's plenty to choose from. Stylus can use any family in [Google Fonts](https://fonts.google.com), from book serifs and plain sans serifs to display faces, scripts and monospaced type. The font menu starts with a short list of favourites, and searching it finds the rest.

An agent is useful here because choosing type means trying things:

- **Finding a typeface.** Describe the feeling, such as "warm, a little old-fashioned, easy to read when small", and ask for three suggestions set in your own headline.
- **Pairing.** Ask for a text face to go with your headline face, and see them together on the page.
- **Setting.** Size, line spacing, letter spacing and line breaks can all be asked for, then adjusted by hand in the [Typography panel](/kb/typography).

![Justified text, text that shrinks to fit its box, and text that follows the outline of a shape](/demos/typography.mp4 "The text wraps again as its box changes, and it's still text.")

## Brochures, magazines and other long documents {#multi-page}

A poster is one composition. A brochure or a magazine is many pages that have to belong together: the same margins, the same few text styles, and images and captions that line up from page to page. Designers often use a page layout app such as InDesign for this. Much of the work is careful repetition, which an agent can take on.

In Stylus, each page is an [artboard](/kb/artboards). A sensible order is:

1. **Set up the pages.** Make a new project and choose **Booklet**, in A4 or A5. The pages sit two to a row, so you can judge them side by side.
2. **Agree the styles.** Ask the agent to set up a few named text styles, such as headline, introduction, body and caption, and to use only those. [Change a style](/kb/text-tools#styles) later, and the text that uses it changes on every page.
3. **Design one or two pages first.** Settle the margins, columns and image sizes there, before the rest exists.
4. **Give it the words.** Ask it to lay out the remaining pages to match, one article or section at a time. It can add page numbers and running headers too.
5. **Read every page.** Look for text that doesn't fit, awkward line breaks and headings left alone at the bottom of a column.
6. **Export a PDF.** All the artboards go into one multi-page PDF, with a bookmark for each artboard. The bookmarks use the artboards' names, so name them first.

### On the roadmap {#roadmap}

More page layout features are planned for Stylus. Until they arrive, here's what to do instead:

- **Text that runs on from one box to the next.** For now, each column is a text box of its own. When the words change, ask the agent to divide them between the columns again.
- **Hyphenation.** For now, give [justified text](/kb/typography#justified) a fairly wide column, or align it left.

Brochures, programmes, zines and short magazines are a good place to start today.

## Things to ask for {#examples}

**Change what's there**

- "Make the outline of every icon the same thickness."
- "Swap the green for our brand blue, and adjust the tints to match."
- "Space these cards evenly and line up their titles."

**Make something new**

- "Draw a flow chart from this list. Keep the boxes the same size."
- "Make a rounded badge for this logo, with the year underneath."
- "Lay out this article over two A4 pages, in two columns, with a large opening headline."

**Explore**

- "Show me this logo in six colour pairs, on separate artboards."
- "Redraw this in a jumping pose, keeping the style."
- "Set this headline in five typefaces that feel hand-made."

Be exact where it matters and loose where it doesn't. Selecting the objects first saves describing them.

## Check the result {#check}

- **Zoom in** on joins and curves. Traced artwork can have small bumps.
- **Try it small.** An icon that works at full size may close up at 16 pixels.
- **Click the text.** If you'll need to change the words later, make sure it's still text and not outlines.
- **Turn the pages.** In a longer document, check that margins, text sizes and page numbers match throughout.
- **Look at the objects list.** A tidy, grouped drawing is easier to hand over.

## Where to go next

- [Getting started with Stylus](/kb/getting-started)
- [Codex or Claude: which to use in Stylus](/kb/codex-vs-claude)
- [Typography](/kb/typography) and [Artboards](/kb/artboards)
- [Find your way around the editor](/kb/the-editor), for editing by hand
- [Use Stylus from Claude Code, Codex or VS Code](/kb/external-agents)
