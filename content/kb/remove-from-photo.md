---
title: "Tutorial: remove a car from the background of a photo"
description: Use Generative fill to take a person or object out of a photo, then combine it with Extract subject to clear away what's behind someone.
section: tutorials
order: 4
published: 2026-12-22
---

A good portrait, with a car parked right behind it. In this tutorial the car goes, and the woman in front of it stays exactly as she was photographed, down to her shadow on the ground.

![The same portrait switching between two versions: with a car behind the woman, and with only the street and hedge](/kb/clips/photo-before-after.mp4 "Before and after.")

The trick is to stack three copies of the photo:

1. **On top, the person**, cut out.
2. **In the middle, a strip of empty street**, just big enough to cover the car.
3. **At the bottom, the original photo**, untouched.

Only the strip is new. Everything else you see is the real photo.

You'll need a [local image model](/kb/local-image-models#install) that can fill and extract, such as **FLUX.2 klein 4B**.

## If nothing is in front of it {#simple}

You may not need all the steps. To remove something that stands clear of everything you want to keep, such as a sign, a passer-by or the subject itself, step 3 is enough: paint over it and fill with the background.

The other steps are for when the thing you want gone is partly behind the thing you want to keep.

## 1. Make a second copy {#copy}

1. Put the photo on an artboard.
2. Open **Assets** and double-click the photo. Its versions are listed on the left.
3. Right-click **Version 0**, the original, and choose **Create new asset**.

**Assets** now has two copies, and changing one doesn't affect the other. The new one has "(v0)" in its name. You'll make the third copy at the end.

## 2. Cut out the person {#extract}

1. Open the first copy, the one on your artboard.
2. Choose **Extract subject**.
3. Under **Subject**, name who or what to keep, such as "person". Under **Exclude**, name what's behind, such as "car".
4. Choose **Extract**.

![A person is cut out of a photo by naming the subject and excluding the car behind](/demos/extract-subject.mp4 "The person is kept, and everything else becomes transparent.")

## 3. Empty the scene {#fill}

Now open the second copy.

1. Choose the brush and paint over the car **and** the person, in plain white or black. Go a little past the edges, and cover shadows too.
2. Switch to the selection tool and drag a box around everything you painted, plus [the right amount of its surroundings](#select).
3. Choose **Generative fill**.
4. Check that **Replace** shows the colour you painted with. Keep **With** set to **Background**.
5. Choose **Generate**.

![Painting over a woman and a car in white, selecting the area, and Generative fill replacing it with an empty street](/kb/clips/photo-fill.mp4 "Painting and generating are sped up here. The fill took about a minute in this recording.")

### How much to select {#select}

The box you drag matters more than anything else here, because the model takes its cues from what's in it and just around it.

- **Big enough to give context.** Include some of the road, the hedge and the light around the painted area, so the model can see what to continue.
- **Small enough to leave out distractions.** Another car, a passer-by or a sign in the box can steer the model, and it may paint in something similar.

In the clip, the box takes in nearly the whole photo, because everything around the car is street, hedge and sky. In a busier photo, keep it tighter.

### Why paint over the person too? {#why-both}

Leave them in, and the model has to guess what's hidden around their outline. With both gone, it only has one job: an empty street. You already have the person safely cut out.

## 4. Cover the car with a strip {#combine}

The filled scene has an empty street, but the ground is new too, so her shadow is missing. That's why you only use the part that hides the car.

1. Go back to the project's tab, where the cut-out is on the artboard.
2. Drag the empty scene from **Assets** onto the artboard.
3. Move it to the top left corner, then drag its bottom right corner until it fills the artboard. The edges snap into place.
4. Choose **Order → Send to back** in the toolbar.
5. Choose **Crop image** in the toolbar. Drag the bottom edge up to just below where the car was, and the top edge down to just above it. Press Enter.

![Placing the empty street behind the cut-out woman, then cropping away the lower part of it](/kb/clips/photo-compose.mp4 "The street goes to the back, and the crop leaves out the ground she's sitting on. Only the bottom edge is cropped in this clip.")

Crop where the two images look alike, such as plain road or open sky, and the join won't show.

## 5. Bring back the original {#original}

1. In **Assets**, double-click the cut-out person. Right-click **Version 0** and choose **Create new asset**, as in step 1.
2. Go back to the project's tab and drag the new copy onto the artboard.
3. Make it fill the artboard, as you did with the street.
4. Choose **Order → Send to back**.

![Making a new copy of the original photo, fitting it to the artboard and sending it to the back, so the car disappears](/kb/clips/photo-original.mp4 "The original fills in the ground and her shadow. The strip hides the car.")

All three copies came from the same photo, so once they're the same size and in the same place, everything lines up.

## If it doesn't look right {#problems}

| You see | Try this |
|---|---|
| A trace of the car is left | Paint a little further past its edges, and fill again |
| The new background looks odd | Go back to the painted version and select a larger area, so the model has more to go on |
| Something you didn't ask for appears | Go back to the painted version and select a smaller area, without the objects that may have suggested it |
| The car still shows above or below the strip | Select the strip in **Objects**, choose **Crop image** again and move that edge |
| You can see where the strip ends | Move the edge to a plainer part of the photo |
| The person's shadow looks wrong or is missing | Crop the strip higher, so the original ground shows |
| Part of the car came along with the person | Extract again, and name it under **Exclude** |
| The person looks shifted against the ground | Make sure all three copies are the same size and line up with the artboard |

Every step is kept as a version of its asset, so you can go back to the painted version, or the original, at any time.

## Try it with other scenes {#more}

The person is now separate from the background, so you can change either one:

- Swap in a different background, or a plain colour.
- Put a headline between the two, so the person stands in front of the letters.
- [Adjust the colours](/kb/effects-and-masks#adjust) of the strip and the original together, to make the person stand out.

Photo by [Farshad Sheikhzadeh](https://unsplash.com/@farshadsheikhzadeh?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText) on [Unsplash](https://unsplash.com/photos/a-woman-sitting-on-the-ground-next-to-a-car-IUR8isHHmgI?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText).
