---
title: "How to put your logo on a poster, shopfront and cup"
description: "Make logo mockups with ChatGPT that keep your real logo: prompts for the poster, shop and cup, and how to place, shade and bend the logo to fit."
section: using
order: 10
published: 2026-12-28
image: /kb/images/purrfect-cup-brand.webp
---

**Generate the scene without a logo, then place your real logo on top.** That's the whole method. An image model can make a convincing shopfront, but if you ask it to include your logo it draws its own version, and the letters may change.

Here's how we did it for Purrfect Cup, an imaginary café, with the prompts we used (spelling tidied). The images were made with GPT Image, through Codex in [Stylus](/).

![A café logo on a poster, on a shop door and on a takeaway cup](/kb/images/purrfect-cup-brand.webp "The same logo file, placed three times.")

You'll need your logo as a [vector](/kb/chatgpt-logo-to-vector), so it stays sharp at any size and can be turned white. The prompts work in ChatGPT too. If you make the scenes there, download them and place the logo in a design app.

## The poster: build it in layers {#poster}

Don't ask for a finished poster in one go. You'd get a single flat image, with text you can't edit. Start with the page, the logo and the words:

> I love blue and orange, let's set up the mood for a poster. Create an A4 artboard with our logo on top, with a cream coloured solid backdrop. Handwritten style text at the bottom with "enjoy the purrfect cup with the company of our furry friends!"

Then add one thing at a time:

> Please generate a photorealistic coffee with latte art that looks like a sleepy cat and place it into the centre of the poster

> That looks good. Please add a pairing coffee plate underneath, sitting over a napkin too

> Now please draw a very simplistic silhouette of a cat's paw and arm reaching upwards from bottom left

![The poster in four stages: logo and message, then a coffee, then a saucer and napkin, then a blue paw and the address](/kb/images/mockup-poster-stages.webp "Four stages. Only the coffee is a generated image; everything else can still be edited.")

Three things made this work:

- **Each part is made the way that suits it.** The coffee is a photo, so it's generated. The paw is a simple shape, so it's drawn. The words are real text.
- **There was a place for everything.** For the paw, we [dragged a box](/kb/work-with-an-agent#point) where it should go, which is clearer than "bottom left".
- **We made the small changes ourselves.** We lightened the cream background and moved the message while the agent was busy. It's quicker than explaining.

## The shopfront: ask for a flat view {#shopfront}

> Please generate a photorealistic photo of a corner shop, Victorian building, wooden door with a glass window, framed on the door. Orthogonal, no perspective distortion

"Orthogonal, no perspective distortion" asks for a view from straight in front. A logo can then go on without being slanted to match. You can also [use a view from an angle](#angle).

![A generated Victorian corner shop with no signs, and the same shop cropped closer with a logo and opening hours on the door and two white cats in the window](/kb/images/mockup-shopfront.webp "As generated, and finished. We cropped in, then added the logo, the opening hours and the cats.")

To make the logo look as if it belongs on the glass:

1. **Make it one colour.** Lettering on a window is usually white or gold. Ours is white.
2. **Keep it small.** On a real door it would sit at eye level, with space around it.
3. **Add a drop shadow.** It makes the logo look more real. In the **Effects** panel, turn on [**Drop shadow**](/kb/effects-and-masks#shadow), then lower **Opacity** and raise **Distance**. The gap between the logo and its shadow makes it look as if it's on the glass, with the room behind.

![The logo on the shop door with a drop shadow, beside the Effects panel](/kb/images/mockup-door-shadow.webp "Our settings (1): Opacity 52%, Angle 79°, Distance 19 and Blur 4.")

Set the angle to match the light in the photo. If the other shadows fall down and to the right, yours should too.

We marked the space below the logo and asked for the opening hours, then changed the font:

> Add opening hours here "Mon-Fri 8am-6pm Sat-Sun 10am-7pm"

> I want a round sans serif font

They're text, so new hours next month take a few seconds.

## The cup: bend it to fit {#cup}

> Please generate a side portrait of a woman wearing jeans, walking, holding a black paper coffee cup, palm side facing camera, cropped to the lower body only

It covers the pose, the object and the crop. Leaving out the face keeps attention on the cup. The cup is plain and dark, so a white logo stands out.

A logo placed flat on a round cup looks like a sticker on the photo. Bend it slightly:

1. Select the logo and open the **Distort** panel.
2. Choose **Create Warp**, and set **Field** to **Bulge**.
3. Raise **Bend** until the middle of the logo seems to come towards you.
4. If the cup is turned away, use **Horizontal** under **Distortion** to make one side larger.

![A white logo on a black paper cup, beside the Distort panel with a Bulge warp](/kb/images/mockup-cup-warp.webp "Our settings (1): Bulge, a Bend of 21% and a Horizontal distortion of 6%.")

Go gently. If you notice the bend, it's too much.

## Context matters {#context}

Read the cup prompt again. It doesn't say where the woman is walking. Look at what came back:

![A generated photo of a woman walking with a black paper cup, past black railings and pale townhouses, with a Union flag and a red bus in the distance](/kb/images/mockup-london-context.webp "The photo before the logo was added. Neither London nor Britain is mentioned in the prompt.")

Railings, townhouses, a Union flag and a red bus. The street is in London because the project is. We'd said so in the very first message, "a corner shop cat café in Teddington, London", and the address was on the poster. We never had to repeat it.

The colours carried over too. By then we'd chosen blue and orange for the logo, and the shop came back with blue paintwork that we hadn't asked for.

To make use of this:

- **Put the lasting facts in your first message:** the name, what it is, where it is and who it's for.
- **Stay in the same chat** for the whole project. A new chat may not know any of it, so start it with a short summary.
- **Say when you don't want it.** For a plain background, ask for one: "a neutral background, no landmarks or flags".

## Boxes and signs seen from an angle {#angle}

A scene doesn't have to be straight on. What matters is whether the edges that are parallel in real life stay parallel in the image.

| The view | What you see | How to fit the logo |
|---|---|---|
| **Straight on** | A flat front | Place it as it is |
| **Orthographic, from an angle** | Slanted sides, with parallel edges | **Rotation** and **Shear** |
| **Perspective**, as in most photos | Edges that get closer together in the distance | The **Perspective** warp |

An orthographic view, such as the isometric style often used for product illustrations, is the easier of the two angled ones. Ask for it like this:

> A plain white box seen from an angle, in isometric projection. Parallel edges stay parallel, with no perspective distortion. No text or labels.

Then fit the logo to one side, in the [**Transform** panel](/kb/arrange-and-transform#transform):

1. Set **Rotation** so the bottom of the logo follows the bottom edge of that side.
2. Change **Shear** until its upright strokes line up with the box's upright edges.
3. Adjust **W** and **H** if it looks stretched.

Image models don't always keep to a projection. If the edges do get closer together, open the **Distort** panel, choose **Create Warp** and the **Perspective** field, then drag the four corners to match the surface. The [Distort guide](/kb/distort#warp) covers the rest.

## Prompts for other things {#prompts}

These are templates for you to adapt. Each one asks for a view, a surface and an empty space.

| For | Ask |
|---|---|
| **A shop sign** | "A photorealistic [type of shop] seen straight on, no perspective distortion, with a blank [colour] sign above the window." |
| **Packaging** | "A plain [colour] [box, bag or jar] on a [surface], front face to the camera, soft daylight, no text or labels." |
| **A T-shirt** | "A person wearing a plain [colour] T-shirt, chest facing the camera, cropped from neck to waist, no print." |
| **A business card** | "Two blank white business cards on a [colour] surface, seen from directly above, soft shadows." |

"No text" or "blank" matters. Without it, image models tend to invent signs and labels.

## Before you show anyone {#check}

- **Look at the logo first.** It should be the same everywhere, because it's the same file.
- **Look for invented words** on signs, books and labels in the background.
- **Check hands and handles.** They're where generated photos most often go wrong.
- **Say it's a mockup.** Don't present a generated shop or customer as a real one.

## Where to go next

- [How to use ChatGPT for logo design](/kb/chatgpt-logo-design), the first half of this project
- [Artboards](/kb/artboards), to keep the poster, shop and cup in one project
- [Work with an agent in Stylus](/kb/work-with-an-agent)
