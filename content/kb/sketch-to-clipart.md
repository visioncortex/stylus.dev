---
title: "How to turn a sketch into clip art with ChatGPT"
description: "Turn a pencil sketch into coloured clip art with ChatGPT and keep your own poses. Three attempts at the same drawing, with the prompts and results."
section: using
order: 11
published: 2026-12-28
image: /kb/images/clipart-from-sketch.webp
---

**Attach a clean photo of your sketch, name the style, say what's in the drawing, and give each part its colour by position.** Then check that the poses are still yours before you change anything else.

We tried the same sketch of three cats three times. Two attempts worked and one went wrong in a useful way. We used Codex in [Stylus](/), with GPT Image. In ChatGPT, attach the sketch to your message and use the same words.

![A line sketch of three cats, and two coloured versions with the same poses](/kb/images/clipart-from-sketch.webp "The sketch, the first attempt and the third. The wink, the tails and the arrangement all come from the drawing.")

## Start with a clean sketch {#sketch}

Use dark lines, even light, and hold the phone straight above the page. Grey paper and shadows can end up as part of the artwork. Ours was cleaned up first, so only the lines were left. The [sketch to vector tutorial](/kb/sketch-to-vector#clean) shows how.

You don't need to draw well. The sketch is there to say what goes where. A wonky line is fine, but a missing tail may stay missing.

## First attempt: let it choose {#first}

> Redraw this into colored clipart of 3 cats of different colors. One must be orange, another blue gray, another black with white spots

This gives a style, a count and three colours, but doesn't say which cat gets which. It's a good way to start when you don't mind, and the poses came back as drawn. The third cat turned out mostly black, though, and the stripes in our sketch became spots, as we'd asked.

## Second attempt: check it used your sketch {#second}

> Redraw this into colored clipart. Top in orange, left in blue gray, right in white with orange spots

The colours were in the right places. The cats weren't ours.

![The sketch beside three new, rounder cartoon cats in different poses](/kb/images/clipart-new-poses.webp "Right colours, wrong cats. The wink and the poses have gone.")

This time the image had been made from the words alone, without the sketch. It's easy to miss, because the result looks good. **If the poses change completely, suspect this before you blame your prompt.** Attach the sketch again and say so:

> Use the attached sketch as the reference. Keep each cat's pose, expression and position exactly as drawn, and only add colour.

## Third attempt: name everything {#third}

> Redraw this into colored clipart of 3 cats. Top should be orange tabby, left should be blue gray, right should be white with orange spots

This is the one we kept. The parts that matter are:

- **The style.** "Clipart" asks for bold outlines and flat colours.
- **The count.** "3 cats" tells it how to read the lines.
- **Position, then colour.** "Top", "left" and "right" can't be misread. "The first cat" can.
- **The right word for the pattern.** "Orange tabby" brought stripes. "Orange" alone gave a plain cat.

## Words that change the style {#styles}

Swap "clipart" for one of these:

| Ask for | You can expect |
|---|---|
| **Clip art** | Bold outlines, flat colours |
| **Sticker** | A thick white border around the shape |
| **Flat vector illustration** | Few or no outlines, simple shapes |
| **Colouring page** | Black lines only, no fill |
| **Children's book illustration** | Softer colours and texture, which are harder to trace |

If you plan to make a vector, add "flat colours, no shading, plain white background".

## Change one thing at a time {#refine}

Ask for small corrections in the same chat:

- "Make the grey cat lighter. Keep everything else the same."
- "Remove the stray mark at the bottom."
- "Make the outlines thicker, and the same thickness on all three."

Compare each result with your sketch as well as with the last version. Small changes add up, and after a few rounds a pose can drift.

## Make a matching set {#set}

One drawing often leads to more: a fourth cat, or a cat with a cup. Attach the finished clip art as well as the new sketch, and say what each one is for:

> The first image is the style to match: the same outline thickness, colours and simple faces. The second is a sketch of a new cat. Redraw the sketch in that style.

## Turn it into a vector {#vector}

What you have is still a raster image, so it blurs when enlarged. Clip art with flat colours traces well. In Stylus, open the image and choose **Vectorize with VTracer** in the toolbar, or ask the agent to do it. You can then recolour a cat with a click, or print it as large as you like.

If the white background gets in the way, choose **Remove background** before you trace.

The [sketch to vector tutorial](/kb/sketch-to-vector) goes through it step by step, from the phone photo to the finished shapes. It also shows how to keep your own pencil lines instead of having them redrawn.

## Where to go next

- [Tutorial: from a pencil sketch to a vector illustration](/kb/sketch-to-vector)
- [Tutorial: from an ink drawing to editable line art](/kb/line-art)
- [How to use ChatGPT for logo design](/kb/chatgpt-logo-design)
