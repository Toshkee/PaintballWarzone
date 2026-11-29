#!/bin/sh
# Hero snimak: isječci iz njihovog reela (Instagram, april 2023, teren kasarne),
# spojeni u petlju od ~9,5 s, bez zvuka, blago sveden ton ka maslinastoj.
# Izvor: assets/source/video/reel-2023-04-barracks.mp4 (720x1280).
# Pokreni: npm run video
set -e
cd "$(dirname "$0")/.."

SRC=assets/source/video/reel-2023-04-barracks.mp4
OUT=public/video
mkdir -p "$OUT"

# Isječci (početak, kraj u sekundama):
#   30.0–32.5  široki kadar terena na krovu
#   11.0–13.0  igrači sa maskama i markerima na krovu
#   13.5–16.4  ekipa pod betonskom pločom
#   35.3–37.4  igrači se kreću kroz ruševine
GRADE="eq=saturation=0.82:contrast=1.06:brightness=-0.02,colorbalance=rm=-0.02:gm=0.02:bm=-0.04"

FILTER="
[0:v]trim=30.0:32.5,setpts=PTS-STARTPTS[a];
[0:v]trim=11.0:13.0,setpts=PTS-STARTPTS[b];
[0:v]trim=13.5:16.4,setpts=PTS-STARTPTS[c];
[0:v]trim=35.3:37.4,setpts=PTS-STARTPTS[d];
[a][b][c][d]concat=n=4:v=1:a=0,fps=30,$GRADE,split=2[hd][sd];
[hd]scale=720:1280[hdo];
[sd]scale=540:960[sdo]
"

ffmpeg -v error -y -i "$SRC" -filter_complex "$FILTER" \
  -map "[hdo]" -an -c:v libx264 -preset slow -crf 29 -pix_fmt yuv420p -movflags +faststart "$OUT/hero-720.mp4" \
  -map "[sdo]" -an -c:v libx264 -preset slow -crf 31 -pix_fmt yuv420p -movflags +faststart "$OUT/hero-540.mp4"

# Poster: prvi kadar petlje (široki teren), isti ton.
ffmpeg -v error -y -ss 30.4 -i "$SRC" -frames:v 1 -vf "$GRADE,scale=720:1280" -q:v 4 "$OUT/hero-poster.jpg"

ls -la "$OUT"

# Fotografije za galeriju iz istog reela (vertikalne, isti ton).
mkdir -p public/media
for pair in "0.6:oprema" "12.0:maske-krov" "15.2:pod-plocom" "31.2:teren-krov" "36.9:rusevine"; do
  t=${pair%%:*}; name=${pair#*:}
  ffmpeg -v error -y -ss "$t" -i "$SRC" -frames:v 1 -vf "$GRADE,scale=720:1280" -q:v 5 "public/media/$name.jpg"
done
ls -la public/media
