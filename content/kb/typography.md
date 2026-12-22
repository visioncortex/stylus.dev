---
title: Typography
description: "Set type in Stylus: letter and word spacing, capitals, paragraphs, justified text, lists, and making text fit its box."
section: panels
order: 2
published: 2026-12-21
image: /kb/images/type-paragraphs.webp
---

The **Typography** panel has everything about how text looks. It combines what Illustrator splits into its Character and Paragraph panels. Select some text to see it. To add text, start with the [text tools](/kb/text-tools).

![The Typography panel beside a selected paragraph](/kb/images/panel-typography.webp "Settings for the letters (1), the paragraph (2) and the box it sits in (3).")

The panel shows only the settings that apply to what you've selected.

## Choose how much to change {#scope}

- **All of it:** select the text as an object.
- **A few words:** double-click the text, then select the words. They can have their own font, size, weight, colour, highlight and border.
- **One paragraph:** put the cursor in it. Alignment, first-line indent, letter and word spacing, and the space before and after apply to that paragraph.

**Line spacing** and **Case** always apply to the whole text box.

## Character {#character}

Family, size, weight, style and colour are also in the toolbar.

**Weight** lists the weights the font has, so a font with only two offers only two.

### Letter spacing, word spacing and case {#spacing}

**Letter spacing** adds the same space between every pair of letters. A number below zero brings them closer. **Word spacing** does the same for the gaps between words.

![The same word with tight, normal and wide letter spacing, and a label shown as typed and in spaced capitals](/kb/images/type-spacing.webp "Large type can take tighter spacing. Small capitals are easier to read with more.")

- **Headlines:** try slightly less than zero.
- **Small labels in capitals:** add a little.
- **Body text:** leave it at 0.

**Case** shows the text in capitals or lower case. Stylus remembers what you typed, so choosing **Aa** brings it back.

### Highlight and text border {#border}

**Highlight** puts a colour behind the words, like a marker pen.

**Text border** draws an outline around the letters. It sits behind them, so even a thick one won't make the letters thinner. Use it to keep a title readable on top of an image.

## Paragraph {#paragraph}

![Two paragraphs set three ways: with a gap between, with a first-line indent, and justified](/kb/images/type-paragraphs.webp "Three ways to set the same two paragraphs.")

### Show where paragraphs start {#paragraph-gaps}

Use a gap or a first-line indent. You rarely need both.

- **Para gap** sets the space after every paragraph in the box.
- **Before** and **After** set it for one paragraph, such as a heading that needs more room.
- **Indent** moves the first line in.

Press **Enter** for a new paragraph. Press **Shift+Enter** to start a new line in the same one, for an address or a line of verse, with no gap added.

### Justified text {#justified}

**Justify** makes both edges straight by widening the spaces between words. The last line of each paragraph stays as it is.

It works best in wide columns. In a narrow one the gaps get large, as in the example above, because Stylus doesn't hyphenate words yet. Make the box wider or the text smaller, or align it left.

### Line spacing {#line-spacing}

**Line spacing** is a multiple of the text size, and starts at 1.2. Long lines are easier to read with more, around 1.4 or 1.5. Large headlines often look better with less.

## Lists {#lists}

Choose bullets or numbers beside **List**. When an item is too long for one line, the rest lines up under its text and not under the bullet.

![A bulleted list, a numbered list and a list with arrows, each with items inside items](/kb/images/type-lists.webp "Bullets and numbers change with each level.")

| To | Press |
|---|---|
| Move an item in a level | **Tab** |
| Move it back out | **Shift+Tab** |
| End the list | **Enter** on an empty item |

If a list is an object of its own, and not part of a text box, the panel has a **List** section too. There you can choose the **Marker**, type your own, give it a colour, and set the gap between items.

## Box {#box}

These decide how text sits in its box.

- **Vertical** puts it at the top, middle or bottom. **Middle** goes by the height of the capitals, so a label on a button looks centred.
- **Padding** keeps text away from the edges, by the same amount on every side.

### When there's too much text {#fit}

A text box keeps the size you drew. If the text doesn't fit, you can drag the box taller, or choose what happens here.

![The same sentence in four boxes: cut off, ending in an ellipsis, spilling out, and shrunk to fit](/kb/images/type-fit.webp "Four ways to handle a sentence that's too long for its box.")

| Setting | What happens |
|---|---|
| **Clipped to the box**, with **Cut** | Lines that don't fit are hidden. This is how a new box starts |
| **Clipped to the box**, with **Ellipsis …** | The same, with … to show there's more |
| **Spills past the box** | Every line shows, even outside the box |
| **Shrink**, beside **Fit** | The text gets smaller until it all fits |

**Shrink** is useful for a row of cards that should stay the same size whatever they say. The size you chose is the largest it will use, and you can set the smallest. If the text still doesn't fit at that size, the overflow setting decides what happens to the rest.

In a circle or an ellipse, **Shrink** has no effect and all the text runs together as one paragraph. Keep the text there short, and set its size yourself.

### Turn text lines into a text box {#merge}

Select one or more text lines and the panel offers **Convert to text box** or **Merge into text box**. It's a quick way to make imported text wrap again.

## If some text is missing {#missing}

The box is probably too short for it. Drag it taller, or choose **Spills past the box** to see everything.

## Where to go next

- [Text box and Text line](/kb/text-tools)
- [Distort](/kb/distort), for text that bends or follows a curve
- [Charts and tables](/kb/charts-and-tables#tables), for text in a table
