---
title: "How to use ChatGPT for logo design: a prompt-by-prompt guide"
description: "Design a logo with ChatGPT using the prompts behind a café logo: exploring ideas, refining one, turning it into a vector and choosing colours."
section: how-to
order: 1
published: 2026-12-28
updated: 2026-12-29
image: /kb/images/logo-wordmarks.webp
---

**To design a logo with ChatGPT, start with a loose brief, choose one idea, then change one thing at a time. Settle the shape first, turn it into a vector, and leave colour until last.**

This guide follows one logo from the first prompt to a shopfront. It's for Purrfect Cup, an imaginary cat café in Teddington, London, and it's the project in the film on [our home page](/).

![The Purrfect Cup project, with its eight artboards: logo ideas, wordmarks, the vector logo, colour pairs, the poster, the shopfront and the takeaway cup](/preview/?file=purrfect-cup "The finished project. Page through its eight artboards, or zoom in on the curves in the viewer.")

The prompts are the ones we typed, with the spelling tidied. We sent them to Codex, OpenAI's agent, which you sign in to with a ChatGPT account. It was working inside [Stylus](/), our vector editor, and made the images with GPT Image. The prompts for exploring and refining work in ChatGPT itself too. Where a step needs a design app, we say so. You won't get exactly the same images, because every result is different.

## 1. Start with a loose brief {#brief}

> I'd like to create a logo for "purrfect cup", a corner shop cat café in Teddington, London

It gives a name, a type of business and a place, and nothing about style. That's deliberate. At this point you want to see what the brief suggests, not to describe a logo you've already imagined.

![Three logo ideas for Purrfect Cup: green lettering with a tail, a cat asleep in a cup, and a round shopfront badge](/kb/images/logo-directions.webp "The first round: a wordmark, a mascot and a badge.")

Three different kinds of logo came back. We didn't use any of them, but they made the choice easier: we wanted the name itself to be the logo.

## 2. Fix the idea and vary the style {#variations}

> I'd like to explore a creative wordmark with a cat's paw reaching for a coffee cup. Please generate 6 variants in different typographic styles: cursive, hand-drawn, calligraphic and playful

This is the prompt that did the most work. It has four parts:

- **The type of logo.** "Wordmark" means the name is the logo. You could also ask for a lettermark (initials), a mascot, an emblem or a symbol.
- **One clear idea.** A paw reaching for a cup says "cat" and "café" in a single gesture.
- **A number.** Six side by side are easier to judge than six in a row.
- **What should differ.** Naming the styles stops you getting the same logo six times.

![Six Purrfect Cup wordmarks in different lettering styles, each with a paw reaching for a cup](/kb/images/logo-wordmarks.webp "The same idea in six styles. The numbers make it easy to say which one you mean.")

## 3. Change one thing at a time {#refine}

> I love the direction of 06. Can we fine-tune it so the coffee cup has a simpler silhouette?

Say which one you like, then name the one part you'd change. If you ask for a new cup, new lettering and new colours together, you can't tell which change helped.

![Concept 06 with a detailed cup and saucer, beside the refined version with a plain cup](/kb/images/logo-simpler-cup.webp "Before and after. The saucer, latte art and rim have gone.")

A simpler cup is also more practical. Fine details disappear when a logo is printed small, and they make it harder to trace.

An image model redraws the whole image each time, so check the parts you didn't mention. If they've moved, add "keep the lettering exactly as it is". In Stylus you can also [drag a box around the part you mean](/kb/work-with-an-agent#point), which is what we did with the cup.

## 4. Turn it into a vector {#vector}

> Perfect, please vectorize it

GPT Image makes raster images, which are grids of pixels. They blur when you enlarge them, and you can't pick out the cup to recolour it. A logo needs to be a [vector](/kb/what-are-raster-and-vector-graphics), made of shapes that stay sharp on a business card or a shop sign.

ChatGPT can write simple vector files as code. That can work for basic shapes, but it isn't the same as tracing the logo you've just approved. For that, use a tracing tool:

- **In Stylus,** ask the agent, as we did, or open the image and choose **Vectorize with VTracer**. You'll need to [set up VTracer](/kb/set-up-vtracer) first.
- **Anywhere else,** save the largest PNG you can and trace it in an app such as [VTracer](https://vtracer.app).

Then zoom in and check the curves, the thin strokes and the gaps inside the letters. If something looks rough, [adjust the trace](/kb/set-up-vtracer#better-trace) before you go on. [How to turn a ChatGPT logo into an editable vector](/kb/chatgpt-logo-to-vector) covers this step in full.

## 5. Leave colour until last {#colour}

> Can we now explore the colour palettes? I want to try a few contrasting pairs: blue-orange, pink-green, what's more?

Two examples show the kind of pairing you want, and "what's more?" asks for ideas you haven't had.

![The finished wordmark in six colour pairs, from cobalt and tangerine to olive and lilac](/kb/images/logo-colour-pairs.webp "One drawing, six colour pairs. Only the colours change.")

Doing this after tracing means every version is the same drawing. Recolouring a vector changes the colour and nothing else. Asking an image model for a blue version can give you a slightly different logo.

## 6. See it in use {#in-use}

A logo can look fine alone and fail on a shop door. Try it on the things it's meant for.

> Please generate a photorealistic photo of a corner shop, Victorian building, wooden door with a glass window, framed on the door. Orthogonal, no perspective distortion

The second sentence is the useful one. A straight-on view gives you a flat surface, so the logo can go on without being slanted to match. For the cup we described the pose and the crop in the same way: walking, side on, holding a black paper cup, lower body only.

![The logo on a café poster, a shop door and a takeaway cup](/kb/images/purrfect-cup-brand.webp "The same vector logo on a poster, a door and a cup.")

**Generate the scene without the logo, then place the real one on top.** If you ask for a shop with your logo on the door, the model redraws the logo, and the lettering may change. We placed ours in Stylus, in white, with a [drop shadow](/kb/effects-and-masks#shadow) on the glass and a slight [bulge](/kb/distort#warp) to follow the cup.

The same goes for words. The poster's message, the address and the opening hours are real text, not part of an image, so the spelling is right and the hours can change.

The prompts and settings for all three are in [how to put your logo on a poster, shopfront and cup](/kb/logo-mockups).

## When it goes wrong {#wrong}

The shop window needed two cats. We asked the agent to draw a pouncing one, which was fine, and then one jumping upwards, which wasn't. So we stopped describing the cat and changed how it was made:

> That's not very good. Please use GPT Image for a few options, then vectorize

![Three black silhouettes of a cat leaping upwards](/kb/images/logo-cat-options.webp "The three new options. We used the first, then had the pouncing cat redone to match.")

An agent can [draw with shapes or generate an image and trace it](/kb/codex-vs-claude#drawing). Drawing suits simple, geometric things. Generating suits anything with anatomy or a natural pose. If two attempts miss in the same way, try the other method before you write a longer prompt.

## Prompts to copy {#prompts}

Replace the parts in brackets.

| To do this | Ask this |
|---|---|
| **Find a direction** | "I'd like to create a logo for [name], a [type of business] in [place]." |
| **Explore one idea** | "Explore a wordmark with [one visual idea]. Generate 6 variants in different typographic styles: [style], [style], [style] and [style]. Number them." |
| **Refine it** | "I love the direction of [number]. Give the [part] a simpler silhouette and keep everything else the same." |
| **Choose colours** | "Show the logo in contrasting colour pairs: [pair], [pair], and four more you'd suggest." |
| **Make a scene for it** | "Generate a photorealistic photo of [place or object], straight on, no perspective distortion, with the [surface] left blank." |

## Before you use the logo {#check}

- **Read it letter by letter.** Image models can misspell names, or draw a letter that isn't quite a letter.
- **Try it small and in one colour.** If it doesn't work in black at the size of a browser icon, simplify it.
- **Look for logos like it.** [OpenAI's terms](https://openai.com/policies/terms-of-use/) say that what you get may not be unique, and that other people may get something similar. Search for similar logos in your field, and ask a lawyer before you register a trade mark.
- **Keep the vector file.** It's the one a printer or sign maker will ask for.

## Where to go next

- [How to turn a ChatGPT logo into an editable vector](/kb/chatgpt-logo-to-vector)
- [How to put your logo on a poster, shopfront and cup](/kb/logo-mockups)
- [What is agentic graphic design?](/kb/what-is-agentic-graphic-design)
- [Work with an agent in Stylus](/kb/work-with-an-agent)
- [Tutorial: from a pencil sketch to a vector illustration](/kb/sketch-to-vector), if you'd rather start by drawing
- [Tutorial: custom lettering](/kb/custom-lettering), to shape the letters yourself
