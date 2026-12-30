---
title: Local image models in Stylus
description: What local image models do in Stylus, which one to install, how much space and memory they need, and what their licences allow.
section: setup
order: 2
published: 2026-12-21
updated: 2026-12-30
---

A generative image model makes images from a description, or changes part of an image you already have. Stylus can install models that run on your own computer. Your images and prompts aren't sent anywhere to use them, there's nothing to pay per image, and they work offline once downloaded.

They make [pixels, not vectors](/kb/what-are-raster-and-vector-graphics). To turn a result into shapes you can edit, trace it with [VTracer](/kb/set-up-vtracer).

## What you can do with one {#uses}

- **Generative fill:** paint over part of a photo and replace it with something else, or with the background.
- **Extract subject:** name what to keep, such as "person", and make the rest transparent.
- **AI upscale:** make a small photo two or four times as wide and high, with finer detail.
- **Generate artwork with an agent:** Claude uses a local model whenever it makes an image. Codex has its own image generation, and can use a local model if you ask. See [Codex or Claude](/kb/codex-vs-claude).

![A hand and cup are painted over in a photo, and Generative fill replaces them with a handbag](/demos/generative-fill.mp4 "Generative fill: open the image from Assets, brush over the area, select it, then say what to put there.")

## Which one to install {#which}

Install **FLUX.2 klein 4B**, marked with a star. It's the only small model that does everything above, and its licence allows commercial work.

| Model | Download | Memory in use | Fill, Extract and Upscale | Choose it for |
|---|---|---|---|---|
| ★ **FLUX.2 klein 4B** | 5.1 GB | 5–6 GB | Yes | Almost everyone |
| **FLUX.2 klein 9B** | 18.9 GB | 19–20 GB | Yes | A larger model, for computers with memory to spare. Non-commercial licence |
| **Z-Image-Turbo** | 6.5 GB | 7–8 GB | No | A different look when generating |
| **FLUX.1 schnell Q4** | 12.1 GB | 12–13 GB | No | A different look when generating |
| **FLUX.1 schnell Q3** | 8.4 GB | 8–9 GB | No | The same model, smaller |
| **SDXL-Turbo** | 4.1 GB | 5–6 GB | No | Quick, rougher ideas |
| **SD-Turbo** | 2.0 GB | 2–3 GB | No | Computers with little memory |

The memory is what the model needs while it works, on top of whatever else is open. If your computer has 8 GB in total, start with a small one.

### Licences and paid work {#licences}

Each model has its own licence, shown before you install it. The one to watch is **FLUX.2 klein 9B**: it's for non-commercial use, and paid client work needs a commercial licence from its maker, Black Forest Labs. **FLUX.2 klein 4B** is under Apache 2.0, which allows commercial projects.

## Install a model {#install}

1. Open **Settings** (the gear at the bottom left), then **Generative Models**.
2. Choose **Install** beside a model.
3. Read the licence, then choose **Accept and install**.

![The Generative Models page in Settings, with a list of models and their Install and Uninstall buttons](/kb/images/settings-generative-models.webp "Which FLUX.2 klein the photo tools use (1), the Local and Runtime tabs (2), the recommended model (3) and Install (4).")

The first install also downloads the **runtime**, the program that runs the models. You don't have to do anything with it, but if a model is installed and still won't work, look in the **Runtime** tab (2) and install it there.

If you have both sizes of FLUX.2 klein, the menu at the top (1) picks the one that **Generative fill**, **Extract subject** and **AI upscale** use.

To get the disk space back, choose **Uninstall**. You can install the model again later.

## Use Extract subject {#extract}

1. Open **Assets** and double-click an image.
2. Choose **Extract subject** in the toolbar.
3. Say what to keep and, if something nearby gets included by mistake, what to exclude.

![A person is cut out of a photo by naming the subject and excluding the car behind](/demos/extract-subject.mp4 "The result is saved as a new version. The original stays in the list.")

## Use Generative fill {#fill}

1. Open the image from **Assets** and choose the brush.
2. Paint over what you want to change in black, or in another plain colour that isn't already there.
3. Switch to the selection tool and drag a box around the painted area. Make it big enough to show the model what's around it, and small enough to leave out unrelated objects that could [steer the result](/kb/remove-from-photo#select).
4. Choose **Generative fill**. Under **With**, keep **Background** to remove the object, or choose **Custom** and describe what should be there.

To take away something *behind* a person, use both tools together: see [remove a car from a photo](/kb/remove-from-photo).

## Use AI upscale {#upscale}

1. Open **Assets** and double-click a photo.
2. Choose **AI upscale** in the toolbar.
3. Choose **2×** or **4×**, then **Upscale**.

![Choosing AI upscale at 4×, the progress bar filling up, then switching between the original photo and the sharper result](/kb/clips/upscale-photo.mp4 "A 512 × 768 photo at 4×. The wait is sped up.")

For which size to choose, and how to remove noise or film grain, see [upscale a photo](/kb/upscale-a-photo).

## Where to go next

- [Image model problems](/kb/troubleshooting#models) if a button is greyed out or an install fails
- [Codex or Claude: which to use in Stylus](/kb/codex-vs-claude)
