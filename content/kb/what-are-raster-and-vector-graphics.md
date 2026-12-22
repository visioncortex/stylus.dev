---
title: What are raster and vector graphics?
description: "Raster images are pixels; vector drawings are shapes. When to use each, how vectorization turns one into the other, and what VTracer does in Stylus."
section: concepts
order: 3
image: /kb/images/raster-and-vector.webp
published: 2026-12-23
---

**A raster image is a grid of coloured dots, called pixels. A vector drawing is a set of shapes, described by points and curves.** Photos are raster. Logos, icons and type are usually vector.

The difference decides how large artwork can go, and what you can change in it later. Most finished designs use both.

## Pixels and shapes {#difference}

![A water drop drawn twice: on the left as a coarse grid of coloured squares with stepped edges, on the right as a smooth outline with five square points and round handles](/kb/images/raster-and-vector.webp "The same drop, both enlarged. On the left, a grid of 16 × 16 pixels. On the right, five points (the squares), with handles (the circles) that bend the curves between them.")

**A raster image is like a mosaic.** Each tile has one colour, and the number of tiles is fixed. An image 512 pixels wide and 512 high has 262,144 of them, and that's all the detail it has. Enlarge it and the tiles get bigger, so edges turn into steps or go soft.

**A vector drawing is like a recipe.** It says "start here, curve through these points, close the shape, fill it with violet". The drawing is made fresh at whatever size you need, so the edges are always sharp.

## Side by side {#compare}

| | Raster | Vector |
|---|---|---|
| **Made of** | Pixels | Shapes, curves and text |
| **When enlarged** | Goes soft, or shows its pixels | Stays sharp |
| **To change it** | Paint over it, or ask an image model | Select a shape, then move, reshape or recolour it |
| **File size grows with** | The number of pixels | The number of shapes |
| **Best for** | Photos, paintings, texture | Logos, icons, type, diagrams, illustration |
| **Common files** | PNG, JPEG, WebP | SVG, AI, EPS |

A PDF can hold both, and so can an SVG. Saving a photo as an SVG doesn't turn it into shapes: it's still a photo, inside a different file.

## Which to use {#which}

**Choose vector when** the artwork has clear edges and flat colours, when it will be used at many sizes, or when you expect to change it. One logo file can serve a browser icon, a business card and a shop sign. Cutting machines need vectors too, because they follow an outline.

**Choose raster when** nearly every spot is a slightly different colour. Skin, fur, clouds and brush marks would take a huge number of shapes to describe, and would still lose something.

**Use both** when you're making a poster, a cover or a page: a photo behind, with type and shapes on top.

## Working with both in Stylus {#stylus}

Stylus is a vector editor that can also hold raster images. They share the same artboard, but you work on them differently.

| | Shapes and text | Raster images |
|---|---|---|
| **By hand** | [Select and reshape them](/kb/select-and-direct-select), or draw with the [pen](/kb/pen-and-pencil) | Move, resize, or [fill and extract parts](/kb/remove-from-photo) |
| **With an agent** | It edits the shapes directly | It makes a new version of the image |

In **Assets**, each item is labelled [**Vector** or **Raster**](/kb/the-editor#assets). Anywhere else, zoom in on an edge. If it stays sharp, it's vector. If you see little squares or a blur, it's raster.

## Vectorization: turn raster into vector {#vectorization}

Some artwork ought to be vector but only exists as pixels: a logo saved as a PNG, a scanned sketch, or an illustration from an image model. **Vectorization**, also called tracing, turns the image into shapes you can edit.

Think of laying tracing paper over an image and drawing round each patch of colour. You end up with a new drawing that looks like the image but is made of separate pieces.

![A cat illustration is traced with VTracer, then opened as vector shapes with editable points](/demos/vectorize-with-vtracer.mp4 "Before tracing, the cat is one raster image. Afterwards, every patch of colour is a shape you can edit.")

### How it works {#how}

![A small image of a water drop in four steps: blurred pixels, the same pixels in flat colours, those colours as three separate layers, and the finished drop with smooth edges and five points](/kb/images/tracing-stages.webp "From pixels to shapes. Each step answers one question about the image.")

1. **Group.** Which pixels belong together? Neighbouring pixels of a similar colour become one area. This decides how many shapes you get, and how much detail is kept.
2. **Layer.** What sits on top of what? Here the highlight lies on the drop, and the drop lies on the background.
3. **Fit curves.** What is the outline? Each area starts with a stepped edge, and the steps are replaced by a few smooth curves. Real corners stay sharp.

Drawings made of lines can be traced another way: by following the middle of each line, so it becomes a stroke with a thickness you can change. In Stylus that's called [Trace as Line Art](/kb/line-art).

### What traces well {#good}

| Image | What to expect |
|---|---|
| Logos, icons, cartoons, flat illustration | A close match, in tidy shapes |
| Ink drawings, comics, hand lettering | Good. Try **Trace as Line Art** if you want to edit the lines |
| Pencil sketches | [Clean up the photo first](/kb/sketch-to-vector) |
| Photos | A stylized image made of many patches, rather than a copy |
| Small print | Letters lose their shape. Set the words again as [text](/kb/text-tools) |

A large, sharp original always helps.

## What is VTracer? {#vtracer}

VTracer is the vectorizer in Stylus: the part that does the tracing, on your own computer. It cleans up and enlarges an image before tracing it, and it can keep soft shading as gradients.

It isn't an image model. An image model makes a new image, while VTracer follows the one you give it. They work well together: [generate an image](/kb/local-image-models), then trace it.

You may also meet the name outside Stylus. [The VTracer app](https://vtracer.app) is an app of its own, for tracing images and preparing them, and it uses the same account. VTracer 1 is the earlier, open-source version, for people who build tracing into their own software.

To use it, [set up VTracer](/kb/set-up-vtracer#activate) once. Then open **Assets**, double-click the image, and choose **Vectorize with VTracer** in the toolbar. You can also ask an agent to trace it.

## Turn vector into raster {#export}

This way is easy, and you'll do it whenever something needs a plain image. Choose **File → Export…**, then a **Format**:

- **Vector**, for SVG: other design apps, websites and cutting machines.
- **Raster**, for PNG, WebP or JPEG: social posts, slides and email. PNG and WebP can have a transparent background.
- **Document**, for PDF: printing and sharing pages.

Keep the Stylus project as your original. You can always export another image from it, but an image can't be turned back into the same shapes.

## Where to go next

- [Set up VTracer in Stylus](/kb/set-up-vtracer)
- [What is agentic vector editing?](/kb/what-is-agentic-vector-editing)
- [Tutorial: from a pencil sketch to a vector illustration](/kb/sketch-to-vector)
- [What are vector graphics?](https://vtracer.app/kb/what-are-vector-graphics) and [How vector tracing works](https://vtracer.app/kb/how-vector-tracing-works) on vtracer.app, in more depth
