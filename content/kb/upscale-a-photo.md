---
title: "Upscale a photo 2× or 4× with a local generative model"
description: Enlarge a small photo on your own computer with AI upscale in Stylus. When to use 2× or 4×, how to remove noise and film grain, and what to check.
section: how-to
order: 5
published: 2026-12-30
---

A photo that looks fine on a phone can turn soft and blocky on a poster. It has a fixed number of [pixels](/kb/what-are-raster-and-vector-graphics), and stretching them doesn't add any. **AI upscale** makes a version with two or four times the width and height, and fills in the fine detail as it goes.

![The same close-up of a woman twice: soft and jagged on the left, with clean strands of hair and a sharp necklace on the right](/kb/images/upscale-detail.webp "Part of a 512 × 768 photo, before and after a 4× upscale, at the same zoom.")

Photo by [Rodrigo Rodrigues | WOLF Λ R T](https://unsplash.com/@wolfart32?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText) on [Unsplash](https://unsplash.com/photos/young-woman-in-blue-outfit-sitting-on-a-street-bench-N7QCgpQYhCs?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText).

AI upscale runs on your computer, so the photo isn't sent anywhere and there's nothing to pay per image.

## Before you start {#before}

You need Stylus 1.0.11 or later, and a [local image model](/kb/local-image-models#install): **FLUX.2 klein 4B** or **9B**. The 4B is the one to get if you have neither.

Start from the best copy of the photo you can find. The original from the camera beats one saved from a chat or a website, and may be big enough already.

## Upscale the photo {#upscale}

1. Open **Assets** and double-click the photo.
2. Choose **AI upscale** in the toolbar.
3. Choose **2×** or **4×**. The line below shows the size now and the size you'll get.
4. Tick **Remove noise** or **Remove film grain** if you want either one gone.
5. Choose **Upscale**.

![Choosing AI upscale at 4×, the progress bar filling up, then switching between the original photo and the sharper result](/kb/clips/upscale-photo.mp4 "A 4× upscale. The wait is sped up: this one took a little over four and a half minutes.")

How long it takes depends on your computer and on the size of the result. You can choose **Cancel** at any point, and the photo stays as it was.

The result is saved as a new version of the photo. Wherever you've placed it on an artboard, it keeps its size and position and just looks sharper.

## 2× or 4×? {#scale}

Go by where the photo will end up, and choose the smaller one if it's enough. It's quicker, and the model has less to fill in.

For print, a common target is 300 pixels per inch:

| Photo | Prints at 300 pixels per inch |
|---|---|
| 512 × 768 px, the original above | 4.3 × 6.5 cm |
| 1024 × 1536 px, at 2× | 8.7 × 13 cm |
| 2048 × 3072 px, at 4× | 17.3 × 26 cm |

Large posters are seen from further away, so they can get by with fewer pixels per inch.

The result can be up to 64 megapixels, and 16,384 pixels on its longest side. That's room for a 4000 × 4000 photo at 2×, or 2000 × 2000 at 4×. If **Upscale** is greyed out, the result would be too big.

## Noise and film grain {#noise}

**Noise** is the coloured speckle in photos taken in low light. **Film grain** is the texture of photographic film, or of a filter that imitates it. Both options start unticked, because your photo may already be clean. Asking the model to remove noise can also make the result too smooth. Tick one only if you can see noise or grain that you want gone. If the result looks too smooth, go back to the original and upscale it again with the option off.

## Check the result {#check}

The new detail is the model's best guess, based on your photo. Colours and shapes follow the original closely, but sometimes the model makes up a detail that was never there. Look closely at:

- **Faces,** especially people you know
- **Small text,** such as signs and labels
- **Patterns,** such as fabric and brickwork

Don't rely on it to read a number plate, or for anything that has to serve as evidence.

To compare the two versions:

1. Double-click the photo in **Assets**. Its versions are listed on the left.
2. Right-click **Version 0**, the original, and choose **Create new asset**.
3. Open the new asset, right-click its tab and choose **Split side by side**.

The original always stays in the list, so you can go back to it.

## Repair a made-up detail {#repair}

If only one spot is wrong, you can keep the rest of the upscaled photo and repair that spot.

### Mask it out {#mask}

This covers the spot with the original photo. It's the one to use when the original looked right, only softer.

1. Make a new asset from **Version 0**, as [above](#check).
2. Put the upscaled photo on an artboard, then the original on top, at the same size and position.
3. Draw a shape over the spot, such as an ellipse, or an outline with the [Pen](/kb/pen-and-pencil). Fill it with white.
4. Select just the shape. In the [**Effects**](/kb/effects-and-masks) panel, under **Adjustments**, set **Blur**. Try **4** to start.
5. Select the shape and the original, then choose **Make mask** under **Mask** in the same panel.

The original now shows only where the shape was. The blurred edge fades it into the upscaled photo, while the details inside stay as they are.

To adjust the fade later, select the masked original, click the **Mask** preview in **Effects**, and change **Blur**.

### Fill it again {#fill}

Use **Generative fill** when the spot needs something new, or should be plain background.

1. Open the upscaled photo from **Assets** and paint over the spot with the brush.
2. Switch to the selection tool and drag a box around it, with a little of its surroundings.
3. Choose **Generative fill**. Under **With**, keep **Background**, or choose **Custom** and describe what should be there.

Keep the box small. A large area is filled in less detail than the photo around it. For more on the box and the brush, see [use Generative fill](/kb/local-image-models#fill).

## When to use something else {#instead}

| You have | Do this instead |
|---|---|
| A logo or an icon | [Trace it](/kb/chatgpt-logo-to-vector). As shapes, it's sharp at any size |
| A drawing in pen or pencil | [Trace the line art](/kb/line-art) |
| A photo with something in the way | [Remove it](/kb/remove-from-photo) first, then upscale |

## Common questions {#questions}

### Why is AI upscale greyed out? {#greyed-out}

Rest the pointer on the button to see why. Usually [FLUX.2 klein isn't installed](/kb/troubleshooting#greyed-out), or the other size of it is chosen in **Settings**.

### Does exporting at a higher DPI scale do the same thing? {#dpi}

No. **DPI scale** sets how many pixels the exported file has. Text and shapes come out sharper at 200%, but a small photo is only stretched. Upscale the photo first, then export.

### Can I upscale a photo twice? {#twice}

Yes, as long as the result is within the size limit. But the second time, the model works from its own guesses, so check the result even more carefully.

## Where to go next

- [Local image models in Stylus](/kb/local-image-models)
- [Remove a car from the background of a photo](/kb/remove-from-photo)
- [Raster and vector graphics](/kb/what-are-raster-and-vector-graphics)
