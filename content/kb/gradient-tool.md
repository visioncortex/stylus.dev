---
title: Gradient tool
description: Add linear, radial and mesh gradients and edit them on the canvas, including the mesh gradients VTracer makes from soft shading.
section: tools
order: 4
published: 2026-12-21
image: /kb/images/gradient-focus.webp
---

The **Gradient** tool (G) puts a gradient's colours and handles on the shape itself, so you can see what you're changing. It covers what Illustrator splits between its Gradient and Mesh tools.

Select one shape, press **G**, and choose the kind of gradient in the toolbar. You can also choose there whether it goes on the **Fill** or the **Stroke**. A new linear or radial gradient goes from the shape's own colour to white.

![Moving a colour along a linear gradient, sliding the bright spot of a radial gradient around, and bending a mesh gradient](/demos/gradients.mp4 "Linear, radial and mesh, on the Gradients page of the Stylus Tour.")

To try it on the same shapes, choose **Help → Open Stylus Tour** and find the **Gradients** page.

## Linear {#linear-radial}

A **linear** gradient runs in a straight line from one colour to the next.

- **Drag across the shape** to draw one.
- **Drag either end** to change the direction and length. Hold **Shift** to keep to 45° steps.

### Change the colours {#colours}

This works the same for linear and radial gradients. Each colour has a round handle beside the line.

- **Click the line** to add a colour.
- **Drag a colour** along the line to move it. The closer two colours are, the sharper the change between them.
- **Click a colour** to select it, then change it in the toolbar. Its opacity (**α**) and exact position (**At**) are there too.
- **Press Delete** to remove the selected colour, or use the bin in the toolbar.

Lower a colour's opacity to 0 to fade the shape out.

The button with two arrows reverses the order. If the gradient ends before the shape does, the menu beside it decides what fills the rest: **Pad** carries on with the last colour, **Reflect** runs the gradient back and forth, and **Repeat** starts it again.

## Radial {#radial}

A **radial** gradient spreads out from a point, in a circle or an ellipse. Drag from where the centre should be to where the last colour should end.

A new one has white on the outside. For a highlight, you want the light colour in the middle, so reverse the colours with the two-arrow button in the toolbar.

### Move the bright spot {#focus}

The first colour doesn't have to sit in the middle. Drag the **yellow handle** and the point the colours spread from, called the focus, moves with it. The outer edge stays where it is, so the colours bunch up on one side and stretch out on the other.

![Three balls with the same gradient: the highlight in the centre, up and to the left, and close to the edge](/kb/images/gradient-focus.webp "Only the focus differs. Off centre, a flat circle starts to look like a ball lit from one side.")

Use it to suggest where the light comes from. If several objects share a scene, move the focus the same way on each. It can go as far as the edge of the gradient, but not past it.

### The other handles {#radial-handles}

| Drag | To |
|---|---|
| The yellow handle | Move the focus only |
| The square in the centre | Move the whole gradient, focus included |
| The square on the right edge | Make it larger or smaller, and turn it |
| The square on the bottom edge | Squash or stretch it into an ellipse |

If you've turned the gradient, the two edge squares turn with it.

For exact numbers, use the angle (**∠**) and **Ratio** in the toolbar. A **Ratio** of 100% is as tall as it is wide.

In Inkscape, you move the focus by holding **Shift** and dragging the centre. Here it has a handle of its own.

## Curved mesh {#mesh}

A **curved mesh** blends colours in two directions, for shading that a straight or round gradient can't give.

- **Drag a corner** to move its colour.
- **Drag a line** between corners to bend it.
- **Double-click a line** to [add another line across it](#split).
- **Shift-click**, or drag across several corners, to change them together.

![Dragging the middle point of a mesh gradient, so its pink centre moves around the shape](/kb/clips/gradient-mesh.mp4 "Dragging the middle point. The colours follow when you let go or pause.")

The point types from [Direct select](/kb/select-and-direct-select#direct-select), **Smooth**, **Mirror** and **Corner**, work on mesh corners too.

### Add more points {#split}

More points let you shade a smaller area. Double-click a line where you want one, and a new line crosses it there, from one side of the mesh to the other.

![Double-clicking the lines of a mesh gradient, which adds a new line across each one until the mesh is a four by four grid](/kb/clips/gradient-mesh-edit.mp4 "Each double-click adds a line, with a point wherever it crosses another.")

- **Double-click an upright line** to add one going across.
- **Double-click a line going across** to add an upright one.

New points start with a blend of the colours on either side, so the gradient looks the same until you move or recolour them. Add lines as you need them: a mesh with fewer points is easier to keep smooth.

## Polygon mesh {#polygon-mesh}

A **polygon mesh** is a grid with straight edges. It's the kind you'll find in traced images, and you can also make one from a rectangle with square corners. Set the number of **Cols** and **Rows** in the toolbar.

With **Vertex colours**, colours blend smoothly from point to point. With **Face colours**, each square has its own, so two neighbours can meet at a sharp edge.

## Mesh gradients in traced images {#traced-mesh}

Blushes, glows and soft shadows fade gradually, which flat shapes can't show. VTracer can trace them as mesh gradients instead: open the traced vector, choose [**Edit in VTracer**](/kb/set-up-vtracer#edit), and tick **Mesh gradient** under **Compositing**. If you don't see the option, your engine version doesn't have it: look for a newer one in [VTracer's settings](/kb/set-up-vtracer#settings).

To edit one, choose the **Gradient** tool and click the area to see its grid. Drag around the points you want, then move or recolour them.

![Selecting part of a traced face with the Gradient tool and moving a few grid points, which shifts the blush on the cheek](/kb/clips/vtracer-mesh.mp4 "The blush on the cheek is part of a mesh. Moving a few of its points moves the colour.")

## Where to go next

- [Set up VTracer in Stylus](/kb/set-up-vtracer), to trace an image
- [Effects and masks](/kb/effects-and-masks), for shadows and colour adjustments
