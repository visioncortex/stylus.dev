#!/bin/bash
# Builds the page's videos and posters from the Stylus repo's recordings.
#
#   bash scripts/encode-media.sh [path to the stylus repo]
#
# The source defaults to ../stylus-public, a checkout of visioncortex/stylus.
# Everything it writes lands in public/, and is committed: the recordings it
# reads are not (the stylus repo ignores *.mov and *.mp4).
set -euo pipefail

SRC="${1:-$(dirname "$0")/../../stylus-public}/assets"
OUT="$(dirname "$0")/../public"
mkdir -p "$OUT/video" "$OUT/demos"

# H.264 in MP4 plays everywhere; +faststart puts the index first so playback
# begins before the download finishes. yuv420p for Safari and Firefox.
h264() {
  ffmpeg -v error -y "$@" -an -c:v libx264 -preset slow -pix_fmt yuv420p -movflags +faststart
}

poster() {
  ffmpeg -v error -y -ss "$2" -i "$1" -frames:v 1 -q:v 3 "$3"
}

# The hero: the Purrfect Cup brand design demo, two minutes. Kept at the
# recording's own size and 50 fps, so UI text is not resampled and the cursor
# moves smoothly; CRF 20 lands near 12.5 MB, between GitHub's 10 MB attachment
# and the 30 MB master. The chapters in src/site.ts are timestamps into it.
h264 -i "$SRC/brand design.mp4" -crf 20 "$OUT/video/brand-design.mp4"
poster "$OUT/video/brand-design.mp4" 0.5 "$OUT/video/brand-design-poster.jpg"

# The five-second feature clips, already cut and encoded for the README.
for clip in branched-history bullets-and-table connectors extract-subject gradients \
  graph-and-chart live-geometry redraw-with-agent shape-effects typography \
  variable-width-stroke vectorize-with-vtracer; do
  cp "$SRC/demos/$clip.mp4" "$OUT/demos/"
done

# A clip cut here, the README's way: one range of a 2880 x 1720 recording
# (from assets/demos.txt), squeezed into five seconds at half size.
cut() {
  local from=$2 to=$3
  h264 -ss "$from" -to "$to" -i "$SRC/$1.mov" \
    -vf "setpts=PTS*5/($to-$from),fps=30,scale=1440:860" -crf 28 "$OUT/demos/$4.mp4"
}

# Renamed from "nested graphic", with a new range; the README's copy of this
# clip is only the WebP, so it is cut from the recording.
cut "linked graphic and live effect" 2 30 linked-graphic-and-live-effect

# Two clips exist in the README only as animated WebP; cut them from their
# recordings to match the rest. Generative fill runs 25 s, so it is sped up.
h264 -i "$SRC/sketch to vector.mp4" -vf "scale=1440:-2,fps=30" -crf 28 "$OUT/demos/sketch-to-vector.mp4"
h264 -i "$SRC/generative fill.mp4" -vf "setpts=PTS/2.5,scale=1440:-2,fps=30" -crf 28 "$OUT/demos/generative-fill.mp4"

# A still for every clip: what readers who ask for less motion see, and what
# shows before a clip has loaded.
for clip in "$OUT"/demos/*.mp4; do
  poster "$clip" 0 "${clip%.mp4}-poster.jpg"
done

cp "$SRC/../docs/stylus-icon.png" "$OUT/icon.png"

echo "done"
du -sh "$OUT/video" "$OUT/demos"
