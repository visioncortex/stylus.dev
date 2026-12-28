---
title: Set up VTracer in Stylus
description: What VTracer does, how to activate it, how to trace an image into editable vector shapes, and how to manage engine versions and devices.
section: setup
order: 1
published: 2026-12-21
---

VTracer turns a raster image, such as a PNG, a JPG or a scan, into vector shapes: outlines you can recolour, reshape and scale to any size. In Stylus it does the tracing, whether you ask for it yourself or an agent does.

It runs on your computer. The images you trace aren't uploaded.

VTracer doesn't invent anything. It follows what is already in the image, so a clean, sharp original gives a clean result. To make a new image, you need an [image model](/kb/local-image-models) or an [agent](/kb/set-up-agents).

## Activate it {#activate}

1. Sign in to your account, in the **Welcome** dialog or from the **Account** icon at the bottom left of the window.
2. Choose **Activate VTracer**. Stylus starts a free trial and downloads the tracing engine.
3. Wait for "VTracer is active on this device."

If you skipped this in the Welcome dialog, sign in, then open **Settings → VTracer** and choose **Install**. It does the same thing.

The account is the same one used by the [VTracer app](https://vtracer.app). Signing out of one signs you out of the other on that computer.

If the trial ends, open **Account → VTracer** and choose **Renew trial**. Only tracing depends on it: you can still open and edit everything you've already traced.

## Trace an image {#trace}

1. Drop the image into your project.
2. Open **Assets** on the left and double-click the image. It opens in a tab of its own.
3. Choose **Vectorize with VTracer** in the toolbar.

![A cat illustration is traced with VTracer, then opened as vector shapes with editable points](/demos/vectorize-with-vtracer.mp4 "The traced version is saved in Assets beside the original.")

For ink drawings, open the small menu beside the button and choose **Trace as Line Art**. Each line becomes a stroke whose thickness you can edit. The [line art tutorial](/kb/line-art) shows the whole process.

For a logo made with ChatGPT, see [how to turn it into an editable vector](/kb/chatgpt-logo-to-vector).

For a photo of a pencil sketch, follow the [sketch to vector tutorial](/kb/sketch-to-vector). It cleans up the photo before anything is traced.

### Change how it was traced {#edit}

Open the vector and choose **Edit in VTracer** in the toolbar. The new trace is on the left and the original on the right: drag the line between them to compare. Change a setting and the trace updates.

Under **Compositing**, **Stacked** lays the shapes on top of one another, so there's solid colour behind each one. **Cutout** fits them side by side, with nothing hidden underneath. To see the difference, pick the arrow at the bottom right and drag a shape aside.

| If | Try this |
|---|---|
| Small details are missing | Set **Resolution** to **Fine** |
| A shape leaves a hole when you move it | Choose **Stacked** |
| Soft shading looks flat | Turn on **Mesh gradient** |
| There are too many points to edit comfortably | Raise **Simplify** |

Choose **Save** to keep the new trace, or **Cancel** to leave things as they were.

![A traced cat in Edit in VTracer: comparing it with the original, then switching from Stacked to Cutout and dragging the outline aside to see what's behind it](/kb/clips/edit-in-vtracer.mp4 "Stacked first, then Cutout. The clip is sped up; tracing takes longer than this.")

### Getting a better trace {#better-trace}

- **Start big and sharp.** A larger original gives smoother curves.
- **Remove the background first** if you only want the subject. **Remove background** appears when the image has a plain one. For photos, use **Extract subject**, which needs a [local image model](/kb/local-image-models).
- **Keep soft shading** such as blushes and glows by tracing it as a [mesh gradient](/kb/gradient-tool#traced-mesh).
- **Photos become illustrations.** A photo can be traced, but expect a stylized, many-shaped result rather than a copy.

The VTracer knowledge base covers this in depth, starting with [What is VTracer?](https://vtracer.app/kb/what-is-vtracer).

## Settings {#settings}

Open **Settings** (the gear at the bottom left), then **VTracer**.

![The VTracer page in Settings, with the GPU option and a list of engine versions](/kb/images/settings-vtracer.webp "GPU acceleration (1), the version in use (2), switching to another version (3), and showing or refreshing the list (4).")

- **Use GPU acceleration when available** (1) speeds up tracing on computers that support it. If traces fail or look wrong, turn it off and try again.
- **VT2 engines** lists the tracing engine's versions. The one in use says **Active** (2). To change, choose **Use** beside another (3), or **Install** if you have none.
- **Show all** (4) lists every published version. You'll rarely need an older one.

## Use it on another computer {#devices}

Each computer you activate counts as a device. To see them, open **Account** and choose the **VTracer** tab. To free up a place, find a computer you no longer use under **Activations** and choose **Release**.

## Where to go next

- [What is vectorization?](/kb/what-are-raster-and-vector-graphics#vectorization) How tracing works, and what traces well
- [VTracer problems](/kb/troubleshooting#vtracer) if it won't activate or trace
- [Local image models in Stylus](/kb/local-image-models)
