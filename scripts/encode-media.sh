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
for clip in branched-history bullets-and-table connectors gradients \
  graph-and-chart live-geometry shape-effects typography \
  variable-width-stroke; do
  cp "$SRC/demos/$clip.mp4" "$OUT/demos/"
done

# A clip cut here, the README's way: ranges of a 2x recording (from
# assets/demos.txt), joined and squeezed into five seconds at half size.
# Screen recordings have a variable frame rate, so each is made steady
# first; otherwise trimmed ranges come out longer or shorter than written.
#   cut "<recording>" <output> <from>-<to> [<from>-<to> ...]   (seconds)
cut() {
  local mov=$1 out=$2; shift 2
  local graph="" inputs="" total=0 n=0 range from to
  for range in "$@"; do
    from=${range%-*} to=${range#*-}
    graph+="[0:v]fps=60,trim=$from:$to,setpts=PTS-STARTPTS[s$n];"
    inputs+="[s$n]"
    total=$((total + to - from)) n=$((n + 1))
  done
  graph+="${inputs}concat=n=$n:v=1:a=0,setpts=PTS*5/$total,fps=30,scale=1440:-2[v]"
  h264 -i "$SRC/$mov.mov" -filter_complex "$graph" -map "[v]" -crf 28 "$OUT/demos/$out.mp4"
}

# The README's copies of these four are only WebPs, re-cut since the MP4s.
cut "linked graphic and live effect" linked-graphic-and-live-effect 2-30
cut "extract subject" extract-subject 1-8 62-64
cut "redraw with agent" redraw-with-agent 2-12 60-75
cut "vectorize with vtracer" vectorize-with-vtracer 1-4 60-64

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
