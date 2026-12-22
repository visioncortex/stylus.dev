---
title: Geometry
description: Combine shapes and keep the originals editable, add an offset outline, round or cut corners, and simplify paths.
section: panels
order: 3
published: 2026-12-21
---

The **Geometry** panel builds new shapes from the ones you have. Its first row matches the Pathfinder in Illustrator, or the Path menu in Inkscape, with one useful difference: the originals stay editable.

## Combine shapes {#combine}

Select two or more shapes and choose one of the four buttons under **Boolean Operator**:

| Button | What you get |
|---|---|
| **Unite** | One shape covering them all |
| **Minus Front** | The back shape with the ones in front cut out of it |
| **Intersect** | Only the part where they overlap |
| **Exclude** | Everything except the overlap |

![The Geometry panel beside a cloud made by joining circles](/kb/images/panel-geometry-boolean.webp "Boolean operators (1), offset (2), line ends and joins (3), and Convert to path (4), which makes the result a plain shape.")

To try another way of combining them, select the result and choose a different button.

### Edit the shapes inside {#edit-inside}

With **Select**, double-click the combined shape. This opens **isolation mode**: the original shapes appear, outlined, and you can work on each one. Move or resize one, and the combined shape updates as you drag.

![Double-clicking a cloud to move one of its circles, then a crescent to move the circle cut out of it](/demos/live-geometry.mp4 "Inside the cloud, then the crescent. The result follows each move.")

- **To see where you are,** look at the top left of the canvas. It shows what you've opened.
- **To leave,** press **Esc**, or double-click an empty part of the canvas. The **Isolation mode** button in the toolbar opens and closes it too.

It works like isolation mode in Illustrator, except that the rest of your artwork doesn't fade. To try it on the same shapes, choose **Help → Open Stylus Tour** and find the **Path Algebra** page.

### Make it permanent {#convert}

When you're sure, select the combined shape and choose **Convert to path**. It becomes one ordinary shape. The originals are gone after that, so do it last.

## Add an outline {#offset}

**Create offset** draws a second shape at an even distance from the first, such as the border of a sticker. A positive distance goes outwards and a negative one goes inwards.

![The Geometry panel with a triangle's offset selected](/kb/images/panel-geometry-offset.webp "The offset keeps its link to the original shape. Change the distance at any time (1).")

If you reshape the original, the offset follows. **Join** decides whether its corners are round, pointed or cut.

## Round or cut corners {#corners}

Select a shape with corners, and **Corners** appears. Choose the style, **Round**, **Chamfer** (cut straight) or **Inverted** (scooped inwards), and set the **Radius**. To change only some corners, pick them first with [Direct select](/kb/select-and-direct-select#corners).

## Lines and paths {#path}

- **Cap** sets how a line ends, and **Join** how it turns a corner.
- **Convert to path** turns a rectangle, ellipse or text into points you can edit. You can't retype text after converting it.
- **Simplify** removes points a path doesn't need. It's useful after sketching with the Pencil.

The button changes with what you've selected, so you'll see only the one that applies.

For arrows between shapes, the panel also shows [**Connector**](/kb/shapes-and-connectors#connect).

## Where to go next

- [Shapes, lines and arrows](/kb/shapes-and-connectors)
- [Distort](/kb/distort)
