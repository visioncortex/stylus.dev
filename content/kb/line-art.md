---
title: "Tutorial: from an ink drawing to editable line art"
description: Trace an inked drawing in Stylus so that every line becomes a stroke you can edit, then make lines thicker and thinner like a pen would.
section: tutorials
order: 2
published: 2026-12-22
---

This tutorial takes a black and white drawing from pixels to finished vector line art. You'll trace a page of inked birds, then give one of them more character by thickening its beak and the line over its head.

You'll need [VTracer activated](/kb/set-up-vtracer#activate), and a drawing of your own to follow along with.

## Why trace it as line art? {#why}

Tracing usually turns each line into a long, thin filled shape with two edges. That's fine for looking at, but to make the line thicker you'd have to move both edges apart.

**Trace as Line Art** follows the middle of each line instead, the way it was drawn. Each line becomes one stroke with a thickness you can change.

| | Vectorize with VTracer | Trace as Line Art |
|---|---|---|
| **Best for** | Colour artwork, logos, flat shapes | Ink drawings, comics, colouring pages, hand lettering |
| **A line becomes** | A filled shape | A stroke |
| **To make it thicker** | Reshape both edges | Change its thickness |

## 1. Start with clean lines {#prepare}

Use dark lines on a white background, as large and sharp as you can. A scan or an export from a drawing app works well.

If you have a photo of a pencil sketch, [clean it up in VTracer](/kb/sketch-to-vector#clean) first. If the drawing has colour, trace it with **Vectorize with VTracer** instead.

## 2. Trace it {#trace}

1. Drop the image into your project.
2. Open **Assets** on the left and double-click the image. It opens in a tab of its own.
3. Open the small menu beside **Vectorize with VTracer** and choose **Trace as Line Art**.

![Zooming in on a bird to see its rough pixel edges, choosing Trace as Line Art, then zooming in on the same bird as smooth strokes](/kb/clips/line-art-trace.mp4 "The same bird before and after. The rough edges are gone, and the beak can be selected on its own. The clip is sped up.")

The result opens in a new tab. Zoom in and compare: the pixels had rough edges, and the strokes are smooth at any size. The white paper is gone too, so you can put the drawing on any background.

If the image was already on an artboard, the traced version takes its place there. The original stays in the project.

### If the trace isn't right {#adjust}

Choose **Edit in VTracer** in the toolbar to change the settings and compare with the original.

| If | Try this |
|---|---|
| Small details are missing | Set **Resolution** to **Fine** |
| Thick lines came out as solid shapes | Raise **Max stroke width** |
| Solid black areas came out as lines | Lower **Max stroke width** |
| There are too many points to edit comfortably | Raise **Simplify** |
| Every line should have one even thickness, for a pen plotter or a laser | Turn off **Variable width** |

Do this before you edit by hand, because a new trace replaces the drawing.

## 3. Thicken the beak {#beak}

A pen line swells and thins as the hand presses and lifts. You can add that by hand, one point at a time.

1. Choose **Direct select** (A) and drag across the tip of the beak to select its points.
2. Turn on **Stroke Width** in the toolbar. Two small circles appear beside a selected point.
3. Drag one of the circles outwards. Every selected point gets thicker by the same amount.

![Selecting the points at the tip of a bird's beak, turning on Stroke Width and dragging to thicken them](/kb/clips/line-art-beak.mp4 "Several points at once. The lines are heavy at the tip and blend back to their normal thickness.")

It's easy to go too far. In the clip the beak gets very heavy, then comes back to something lighter before the mouse is released.

## 4. Thicken the line over the head {#head}

This time change a single point.

1. Point at the line over the head to see its points, and click the one near the top.
2. Drag a circle outwards. The box beside the **Stroke Width** button shows the exact thickness, here going from about 5 to 11.

![Selecting one point on the line over a bird's head and dragging to make the line swell there](/kb/clips/line-art-head.mp4 "One point changed, and the whole line swells and tapers around it.")

The line now swells over the head and tapers down the back, as if the pen had been pressed there.

**Where to add weight:** try the underside of a shape, the outside of a curve, or the parts nearest the viewer. Leave small details thin. A few heavier lines have more effect than many.

## 5. Finish it {#finish}

- **Reshape a line** by dragging its points or the curve itself, still with [Direct select](/kb/select-and-direct-select#direct-select).
- **Change the ink colour.** Select the lines and pick a new line colour in the toolbar.
- **Add colour underneath.** Draw shapes with the [Pen](/kb/pen-and-pencil), then right-click them and use **Order** to send them behind the lines.
- **Ask an agent** for the repetitive part, such as "make the outline of every bird a little heavier than its feathers".

Your changes appear wherever the drawing is used in the project.

## Where to go next

- [From a pencil sketch to a vector illustration](/kb/sketch-to-vector), to turn a drawing into colour artwork
- [Make a line thicker and thinner](/kb/select-and-direct-select#stroke-width), for everything Stroke Width can do
- [Set up VTracer in Stylus](/kb/set-up-vtracer)
- [Line art tracing](https://vtracer.app/kb/line-art-tracing) on vtracer.app, for how it works and more examples
