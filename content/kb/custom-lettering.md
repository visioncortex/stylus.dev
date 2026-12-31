---
title: "Tutorial: turn a word into custom lettering"
description: Set a word in Stylus, convert it to a path, then round and sharpen its corners to make lettering of your own for a logo or a headline.
section: tutorials
order: 3
published: 2026-12-22
---

Many logos start as an ordinary typeface with a few letters changed. In this tutorial you'll set the word HELLO in a plain, square font and give it soft, rounded ends while keeping its crossbars crisp. It takes four steps and no drawing.

You'll use three tools: [Text line](/kb/text-tools#text-line), [Select](/kb/select-and-direct-select#select) and [Direct select](/kb/select-and-direct-select#direct-select).

## 1. Set the word {#set}

Start close to the look you want. Bold, simple letters are the easiest to change.

1. Press and hold the **Text box** tool and choose **Text line**.
2. Click the canvas, type "Hello" and press **Esc**.
3. Drag a corner of the box to make the word large. Hold **Shift** to keep its proportions.
4. Open the font menu in the toolbar and choose **Bebas Neue**. If it isn't in the list, search for it. This font has only capitals, so the word becomes HELLO.

![Typing Hello as a text line, scaling it up and changing the font to Bebas Neue](/kb/clips/lettering-set.mp4 "Type it, scale it, then choose the font.")

Get the spelling, font and letter spacing right now, while it's still text.

## 2. Convert it to a path {#convert}

Right-click the word and choose **Convert to path** (**⇧⌘O**, or **Ctrl+Shift+O** on Windows and Linux). If you know Illustrator, this is Create Outlines.

![Right-clicking the word, choosing Convert to path, then double-clicking to open it](/kb/clips/lettering-convert.mp4 "After converting, blue points appear on every letter. Double-click to open the word.")

The word looks the same, but it's now a shape made of points, and you can't retype it. **Duplicate** the text first and keep the copy to one side if the wording might change.

**Double-click** the word to open it. Each letter can now be selected and moved on its own, which is also how you'd adjust the gap between two of them.

## 3. Round the corners {#round}

1. Choose **Direct select** (A). Small diamonds appear inside the corners. If they don't, turn on the **Corner widget** in the toolbar.
2. Drag across H, E, L and L to select their points. Leave out the O, which is already round.
3. Drag any one of the diamonds. All the selected corners round together. Keep going until they stop changing.

![Selecting the points of four letters and dragging one diamond to round all their corners](/kb/clips/lettering-round.mp4 "One drag rounds every selected corner. The O isn't selected, so it stays as it was.")

The strokes now have round ends that match the O.

## 4. Sharpen the ones you want back {#sharpen}

Rounding everything has softened the places where the crossbars meet the stems. Those read better sharp.

1. Drag a small box across the middle of the H and E, over the inside ends of their crossbars. That selects six points: four in the H and two in the E.
2. Drag one of their diamonds back towards its corner, until the label says **Radius 0**.
3. Choose **Select** (V) and click an empty part of the canvas to see the word without its points.

![Selecting the inside corners of the H and E and dragging them back to a radius of 0](/kb/clips/lettering-sharpen.mp4 "The crossbars are crisp again, and the ends stay round.")

That contrast, soft outside and crisp inside, is what makes it look designed rather than just rounded.

The corners stay adjustable. You can come back later, select any of them and change the radius.

## Take it further {#further}

- **Type an exact radius,** or cut the corners instead of rounding them, under **Corners** in the [Geometry panel](/kb/geometry#corners).
- **Stretch one part,** such as the leg of the last L, by selecting its end points with Direct select and dragging them. Hold **Shift** to keep it straight.
- **Cut a shape out of the word,** such as a stripe or a notch, with [**Minus Front**](/kb/geometry#combine).
- **Ask an agent for variations.** Select the word and try "show me three versions of this with different corners, on separate artboards".

## If something doesn't work {#problems}

- **Convert to path does nothing.** Look at the message at the bottom of the window. Stylus needs the font's file to trace the letters. Any font from the font menu works, but a font that came with an imported document may not. Choose another and try again.
- **Too many corners changed.** Undo, click an empty part of the canvas, then select only the points you want.

## Where to go next

- [Pen and Pencil](/kb/pen-and-pencil#precise), to draw a letter from scratch
- [Distort](/kb/distort), to bend a word and keep it as text
- [Typography](/kb/typography)
