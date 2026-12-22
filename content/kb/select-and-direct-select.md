---
title: Select and Direct select
description: Move, resize and group objects with Select, and edit points, curves, corners and stroke width with Direct select, much as in Illustrator.
section: tools
order: 1
published: 2026-12-21
---

**Select** (V) works on whole objects. **Direct select** (A) works on the points inside them. They're the black and white arrows from Illustrator, or the Selector and Node tools from Inkscape, and for the most part they behave the same.

## Select {#select}

Click an object to select it, then drag to move it. Drag a handle to resize, or the round one above the box to rotate.

| To | Do this |
|---|---|
| Add to or remove from the selection | **Shift**-click |
| Select several | Drag across them from empty canvas |
| Select only what's fully inside | Hold **Alt** (**⌥**) while dragging across |
| Copy while moving | Hold **Alt** (**⌥**) and drag the object |
| Move in a straight line or at 45° | Hold **Shift** while dragging |
| Resize from the centre | Hold **Alt** (**⌥**) while resizing |
| Nudge | Arrow keys, or **Shift** with an arrow for 10 at a time |
| Go to the next object | **Tab** |

### What double-clicking does {#double-click}

- **A group** opens, so you can work on what's inside. **Esc**, or a double-click outside, steps back out. It's like Illustrator's isolation mode, except that everything else stays visible.
- **Text** gets a cursor, ready to type.
- **An empty rectangle or ellipse** gets [text that fits inside it](/kb/shapes-and-connectors#text), as in Google Slides.
- **A raster or vector asset** opens in a tab of its own.
- **Combined shapes** open the same way, so you can [move the originals](/kb/geometry#edit-inside) and watch the result change.

### Different from what you may expect {#differences}

- **Images keep their proportions** when you drag a corner, and shapes don't. **Shift** switches either one round.
- **Artboards aren't selected here.** Use the [Artboard tool](/kb/artboards) to move or resize them.
- **Resizing a text box rewraps the words.** To scale the letters too, turn on **Scale text** in the toolbar.
- **Objects snap** to others as you move them. The magnet in the toolbar turns that off.
- **Shear** is a toolbar button. Turn it on and drag an edge of the box.

## Direct select {#direct-select}

Click a shape to see its points. Click a point to select it, or drag across several, then drag them where you want.

| To | Do this |
|---|---|
| Add or remove points | **Shift**-click them, or **Shift**-drag across them |
| Select both ends of a segment | Click the line between two points |
| Select every point of a shape | Double-click its outline, or click its fill |
| Bend a curve | Drag the curve itself, or a point's handles |
| Move one handle without the other | Hold **Alt** (**⌥**) and drag it |
| Pull new handles out of a point | Hold **Alt** (**⌥**) and drag the point |
| Delete the selected points | **Delete**. The shape closes over the gap |

To change what kind of point it is, use the toolbar: **Smooth** keeps both handles in line, **Mirror** also keeps them the same length, and **Corner** removes them.

Direct select also reaches inside groups, so you can edit one item without opening the group first.

### Resize or turn a few points {#box}

Turn on **Transform box around anchors** in the toolbar and select two or more points. A box appears around only those, like the transform handles on Inkscape's nodes.

![Selecting the points of a cat's ears and stretching them taller](/kb/clips/direct-select-transform.mp4 "Stretching just the ears. The rest of the cat stays as it was.")

### Round a corner {#corners}

Turn on the **Corner widget** in the toolbar, select a corner point and drag its diamond inwards. If you've selected several corners, they round together. These are like Illustrator's live corners: you can change the radius later.

![Rounding the points of a star by dragging a small diamond](/kb/clips/direct-select-corner-radius.mp4 "The radius is shown while you drag.")

To see this used on a whole word, follow the [custom lettering tutorial](/kb/custom-lettering).

For an exact radius, or a cut corner instead of a round one, use **Corners** in the [Geometry panel](/kb/geometry#corners).

### Make a line thicker and thinner {#stroke-width}

Turn on **Stroke Width** in the toolbar to give a line a different thickness at each point, like a brushstroke. Point at one of the line's points and drag either of the two small circles beside it. Both sides move together, and the line blends smoothly to the next point.

![Thickening the outline of a bird's beak and the top of its head, one point at a time](/demos/variable-width-stroke.mp4 "Thickening the beak, then the top of the head.")

- **Set an exact thickness** by selecting a point and typing it in the box beside the button. `0` tapers the line to nothing.
- **Change several points** by selecting them first. A drag adds the same amount to each, and typing makes them all equal.
- **Change the thickness between two points** by adding one there with the [Pen](/kb/pen-and-pencil#continue).

It does the job of Illustrator's Width tool, or Inkscape's Power stroke, but the widths belong to the line's own points. The shape needs a line for this to work. Traced drawings have one if you used [Trace as Line Art](/kb/line-art). Turn the button off when you're done.

### If you keep picking the wrong thing {#anchors-only}

Turn on **Select anchors only** in the toolbar. Clicks and drags then take points and nothing else, which helps in crowded artwork.

## Where to go next

- [Pen and Pencil](/kb/pen-and-pencil), to draw new paths
- [Arrange and Transform](/kb/arrange-and-transform), to line things up exactly
