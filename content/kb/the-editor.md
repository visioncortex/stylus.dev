---
title: Find your way around the editor
description: A map of the Stylus window, every tool with its shortcut and its Illustrator and Inkscape counterpart, and what each panel is for.
section: using
order: 2
published: 2026-12-21
---

If you've used Illustrator or Inkscape, most of Stylus will feel familiar. The tools do the same jobs, and most of their keys are the ones Illustrator uses. This page is the map; each tool and panel has a page of its own.

![The Stylus window with its main areas marked](/kb/images/stylus-tour.webp "Views (1), the open view (2), tools (3), the toolbar (4), the button that shows the right sidebar (5), and Account and Settings (6).")

To try things as you read, open the sample project with **Help → Open Stylus Tour**.

## The tools {#tools}

Tools float over the canvas. A small mark in the corner of a tool means another is behind it: press and hold, or right-click, to see it.

| Tool | Key | In Illustrator | In Inkscape |
|---|---|---|---|
| [**Select**](/kb/select-and-direct-select) | V | Selection | Selector |
| [**Direct select**](/kb/select-and-direct-select#direct-select) | A | Direct Selection | Node tool |
| [**Pen**](/kb/pen-and-pencil) | P | Pen | Pen |
| [**Pencil**](/kb/pen-and-pencil#pencil) | N | Pencil | Pencil |
| [**Text box**](/kb/text-tools) | T | Area type | Text in a frame |
| [**Text line**](/kb/text-tools#text-line) | Shift+T | Point type | Text |
| [**Gradient**](/kb/gradient-tool) | G | Gradient, Mesh | Gradient, Mesh |
| [**Artboard**](/kb/artboards) | Shift+O | Artboard | Pages |
| [**Line**, **Arrow**](/kb/shapes-and-connectors#lines) | \\, Shift+\\ | Line Segment | Pen, Connector |
| [**Rectangle**, **Ellipse**](/kb/shapes-and-connectors) | M, L | Rectangle, Ellipse | Rectangle, Ellipse |
| **Hand** | H | Hand | Hold Space |

The bar along the bottom of the window says what the current tool can do. It's the quickest reminder there is.

## The toolbar {#toolbar}

The bar across the top changes with what you've selected: colour and line for a shape, font and size for text, name and size for an artboard. **Undo** and **Redo** are always at the left.

## The panels {#panels}

Open the right sidebar with the button at the far right of the toolbar. Select something, then open the panel you need.

| Panel | Use it to |
|---|---|
| [**Arrange**](/kb/arrange-and-transform) | Align, space out, group, and crop with a shape |
| [**Typography**](/kb/typography) | Set fonts, spacing, paragraphs and lists |
| [**Geometry**](/kb/geometry) | Combine shapes, add outlines, round corners |
| [**Distort**](/kb/distort) | Bend artwork, or run text along a curve |
| [**Table & Chart**](/kb/charts-and-tables) | Edit the numbers behind a chart, or a table's look |
| [**Effects**](/kb/effects-and-masks) | Adjust colour, add shadows and masks |
| [**Transform**](/kb/arrange-and-transform#transform) | Type an exact position, size or angle |
| **Element Inspector** | See the SVG code behind the selected item |

### Element Inspector {#inspector}

![The Element Inspector listing the attributes of a selected image](/kb/images/panel-element-inspector.webp "The selected item's name and attributes (1).")

It shows the SVG element behind whatever you've selected, with its attributes. You can do everything else in this guide without it.

## The views {#views}

The buttons on the left switch between **Artboards**, [**History**](/kb/branched-history), **Objects** (every item, as a list), [**Assets**](#assets) (your raster and vector artwork), **Search** and **Agents**.

Every edit is [saved as you make it](/kb/branched-history#saving), so there's no need to save by hand. **⌘S** adds a checkpoint to **History**.

### Two kinds of asset: vector and raster {#assets}

**Assets** holds the artwork a project is built from. Each asset is one of two kinds, and its label says which:

| | Vector | Raster |
|---|---|---|
| **Made of** | Shapes, curves and text | Pixels |
| **Also called** | A drawing | An image |
| **Comes from** | Tracing, an SVG file, or artwork you make in Stylus | Photos, scans and generated images |
| **To change it by hand** | Edit its shapes with the usual tools | Paint, fill or extract parts |
| **To change it with an agent** | **Redraw with Agent** | **Edit Image with Agent** |

"Drawing" and "image" are everyday words, and less precise. A scanned pencil drawing is raster, and people often call an SVG an image. When it matters, go by **Vector** or **Raster** on the label.

Double-click either kind to open it in a tab of its own, or drag it onto the canvas to place it. To turn a raster asset into a vector one, [trace it with VTracer](/kb/set-up-vtracer). For more on the difference, see [What are raster and vector graphics?](/kb/what-are-raster-and-vector-graphics)

## Moving around {#zoom}

On Windows and Linux, use **Ctrl** where this table says ⌘, and **Alt** for ⌥.

| To | Press |
|---|---|
| Move the canvas, in any tool | Hold **Space** and drag |
| Zoom in or out | **⌘+** or **⌘−** |
| Fit the artboard in the window | **⌘0** |
| Fit everything in the window | **⌘⌥0** |
| See at actual size | **⌘1** |
| See outlines only | **⌘Y** |
| Find any command by name | **⌘P** |

## Where to go next

- [Select and Direct select](/kb/select-and-direct-select), the two tools you'll use most
- [Work with an agent in Stylus](/kb/work-with-an-agent)
