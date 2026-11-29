#!/bin/sh
# Hero snimak iz njihovog reela (Instagram, april 2023, teren kasarne).
# Izvor je vertikalan (720x1280), pa se za veliki ekran pravi posebna vodoravna
# montaža: svaki isječak dobija svoj kadar (y pomak isijecanja), da maske i
# objekat ostanu u kadru. Za telefon ide vertikalna montaža.
# Ton: tamniji, manje zasićen, filmski. Zrno se dodaje u CSS-u, ne ovdje.
# Izvor: assets/source/video/reel-2023-04-barracks.mp4
# Pokreni: npm run video
set -e
cd "$(dirname "$0")/.."

SRC=assets/source/video/reel-2023-04-barracks.mp4
OUT=public/video
mkdir -p "$OUT" public/media

GRADE="eq=saturation=0.72:contrast=1.1:brightness=-0.035:gamma=0.96,colorbalance=rs=-0.03:bs=0.02:rh=0.02:bh=-0.03"

# Vodoravna montaža (početak:kraj:y):
#   30.0–33.0 y300  ekipe prolaze pored objekta na krovu
#   12.0–13.2 y30   dva igrača u maskama, markeri, nebo
#   13.6–16.4 y140  ekipa pod betonskom pločom
#   35.0–37.4 y380  igrač nišani iz ruševina
WIDE="
[0:v]trim=30.0:33.0,setpts=PTS-STARTPTS,crop=720:405:0:300[a];
[0:v]trim=12.0:13.2,setpts=PTS-STARTPTS,crop=720:405:0:30[b];
[0:v]trim=13.6:16.4,setpts=PTS-STARTPTS,crop=720:405:0:140[c];
[0:v]trim=35.0:37.4,setpts=PTS-STARTPTS,crop=720:405:0:380[d];
[a][b][c][d]concat=n=4:v=1:a=0,fps=30,scale=1280:720:flags=lanczos,unsharp=5:5:0.4,$GRADE[w]
"
ffmpeg -v error -y -i "$SRC" -filter_complex "$WIDE" -map "[w]" -an \
  -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart "$OUT/hero-wide.mp4"
ffmpeg -v error -y -ss 0.4 -i "$OUT/hero-wide.mp4" -frames:v 1 -q:v 4 "$OUT/hero-wide.jpg"

# Vertikalna montaža za telefon (isti redoslijed, puni kadar).
TALL="
[0:v]trim=30.0:33.0,setpts=PTS-STARTPTS[a];
[0:v]trim=12.0:13.2,setpts=PTS-STARTPTS[b];
[0:v]trim=13.6:16.4,setpts=PTS-STARTPTS[c];
[0:v]trim=35.0:37.4,setpts=PTS-STARTPTS[d];
[a][b][c][d]concat=n=4:v=1:a=0,fps=30,scale=540:960,$GRADE[t]
"
ffmpeg -v error -y -i "$SRC" -filter_complex "$TALL" -map "[t]" -an \
  -c:v libx264 -preset slow -crf 30 -pix_fmt yuv420p -movflags +faststart "$OUT/hero-tall.mp4"
ffmpeg -v error -y -ss 0.4 -i "$OUT/hero-tall.mp4" -frames:v 1 -q:v 4 "$OUT/hero-tall.jpg"

# Fotografije iz istog reela (vertikalne, isti ton).
for pair in "0.6:oprema" "12.8:maske-krov" "15.2:pod-plocom" "31.2:teren-krov" "36.9:rusevine"; do
  t=${pair%%:*}; name=${pair#*:}
  ffmpeg -v error -y -ss "$t" -i "$SRC" -frames:v 1 -vf "$GRADE,scale=720:1280" -q:v 5 "public/media/$name.jpg"
done
# Vodoravni kadrovi za široke panele (isti y pomaci kao u montaži).
for spec in "31.0:300:krov-objekat" "12.8:30:maske-nebo" "15.8:180:ploca-ekipa" "36.4:380:nisan-rusevine" "14.0:110:ekipa-maske" "33.4:300:teren-siroko"; do
  t=$(echo "$spec" | cut -d: -f1); y=$(echo "$spec" | cut -d: -f2); name=$(echo "$spec" | cut -d: -f3)
  ffmpeg -v error -y -ss "$t" -i "$SRC" -frames:v 1 -vf "crop=720:405:0:$y,scale=1280:720:flags=lanczos,unsharp=5:5:0.4,$GRADE" -q:v 4 "public/media/$name.jpg"
done

rm -f "$OUT/hero-720.mp4" "$OUT/hero-540.mp4" "$OUT/hero-poster.jpg"
ls -la "$OUT" public/media
