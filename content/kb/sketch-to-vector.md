---
title: "Tutorial: from a pencil sketch to a vector illustration"
description: Photograph a pencil sketch, clean it up in VTracer, have an agent colour it in Stylus, and trace it into vector artwork you can edit.
section: tutorials
order: 1
published: 2026-12-22
---

A quick pencil sketch is often the best way to say what you want. In this tutorial, a phone photo of three cats becomes a colour illustration made of vector shapes, with each cat in the pose it was drawn in.

There are four steps: photograph the sketch, clean it up in VTracer, colour it with an agent in Stylus, then trace it.

You'll need:

- The [VTracer app](https://vtracer.app), signed in with the same account as Stylus
- [VTracer activated in Stylus](/kb/set-up-vtracer#activate)
- [Codex or Claude](/kb/set-up-agents). Codex can make images by itself. Claude needs a [local image model](/kb/local-image-models).

## 1. Photograph the sketch {#photograph}

- **Draw with clear, dark lines.** Light, feathery strokes are harder to separate from the paper.
- **Use even light,** and hold the phone straight above the page.
- **Fill most of the frame** with the drawing.

Don't worry about grey paper, smudges or a few rubbed-out lines. The next step deals with those.

## 2. Clean it up in VTracer {#clean}

A photo of a sketch is mostly paper: grey tones, shadows and creases. An image model can mistake those for part of the drawing, so take them out first. The VTracer app can lift your pencil lines off the page and leave the rest behind. It does this on your computer.

1. Open the VTracer app and choose the **Generative AI** tab.
2. Drop the photo on the canvas and wait while it reads the sketch. The cleaned drawing appears under **Sketch** on the right.
3. Choose **B/W** for lines only, or **Color** to keep soft shading as well.
4. Right-click the cleaned drawing and choose **Copy**.

![A phone photo of three cats sketched in pencil on grey paper, beside the same drawing as clean black lines on white](/kb/images/sketch-cleanup.webp "The photo, and what VTracer keeps. The paper, the shadows and a half-erased fourth cat are gone.")

You don't need to write a prompt or press **Generate** there. You only want the clean drawing. If there's no **Copy** when you right-click, update VTracer.

## 3. Colour it with an agent {#colour}

1. In Stylus, open a project, click the canvas and paste (**⌘V**, or **Ctrl+V** on Windows and Linux).
2. Double-click the image to open it in a tab of its own.
3. Choose **Edit Image with Agent** in the toolbar.
4. Say what each part should become, and send it.

![Asking an agent to redraw three sketched cats as coloured clip art, and the cats coming back in colour in the same poses](/demos/sketch-to-vector.mp4 "The same three cats. Generation takes 30s with Codex.")

The request in the clip was:

> Redraw this into colored clipart of 3 cats. Top should be orange tabby, left should be blue gray, right should be white with orange spots.

It works because it covers three things:

- **The style.** "Clipart" asks for bold outlines and flat colours, which also trace well. "Flat vector illustration" and "sticker" are good choices too.
- **What's there.** "3 cats" tells the agent how to read the lines.
- **Which is which.** Top, left and right are clearer than "the first one".

For other ways to word it, and what went wrong when we tried, see [how to turn a sketch into clip art with ChatGPT](/kb/sketch-to-clipart).

If a pose drifts, add "keep the poses and arrangement exactly as drawn". If a stray mark was left on the page, ask the agent to ignore it.

Not quite right? Ask for one change at a time, such as "make the grey cat lighter". Earlier versions stay in the list on the left, your sketch included, so you can always go back.

## 4. Turn it into vectors {#trace}

What you have now is still a raster image. With it open, choose **Vectorize with VTracer** in the toolbar.

The result opens in a new tab as shapes you can edit. Click a cat's body to change its colour, or use [Direct select](/kb/select-and-direct-select#direct-select) to reshape an ear. If the image was on an artboard, the traced version takes its place there.

If small details are missing or there are too many shapes, [change how it was traced](/kb/set-up-vtracer#edit).

## If you want to keep your own lines {#line-art}

An agent redraws your sketch, so the lines in the result are its own. To keep the ones you drew, skip step 3:

1. Clean up the photo as in step 2, and choose **B/W**.
2. Paste it into Stylus and double-click it.
3. Open the small menu beside **Vectorize with VTracer** and choose **Trace as Line Art**.

Each pencil line becomes a stroke you can reshape or make thicker. The [line art tutorial](/kb/line-art) carries on from there.

| | Colour it with an agent | Trace your own lines |
|---|---|---|
| **You get** | Finished colour artwork | Black line art |
| **The lines are** | Redrawn, in your poses | Yours |
| **Good for** | Characters, stickers, spot illustrations | Inked drawings, colouring pages, logos drawn by hand |

## Where to go next

- [Work with an agent in Stylus](/kb/work-with-an-agent)
- [Pencil to vector](https://vtracer.app/kb/pencil-to-vector) on vtracer.app, for going from sketch to SVG in the VTracer app alone
- [Tutorial: from an ink drawing to editable line art](/kb/line-art)
