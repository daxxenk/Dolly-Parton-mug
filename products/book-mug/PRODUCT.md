# Book Stack Mug — everything Claude needs

> FILL THIS IN FIRST. Items marked `[FILL]` are not known yet. Do not invent details: copy only what the reference photos and the creator show you.

## What it is
Ceramic mug shaped like a stack of five hardback books (the top book is the cup itself). Colours, top to bottom: pastel pink cup ("Dolly" gold signature script + "HELLO, I'M DOLLY" in gold, gold butterflies, small clear rhinestones, gold spine lines), pastel yellow book ("JOLENE" in gold with gold butterfly and rose ornaments), white book ("9 to 5" in thin dark-grey numerals, gold butterfly, small gold wax-seal "T"), white book on a mint-blue cover ("COAT OF MANY COLORS" in rainbow letters, gold butterfly, blue needle and thread), coral-pink bottom book ("I Will Always Love You" in white serif, gold butterfly). Gold spine bands on every book. Handle: pastel pink, curved, dotted with small clear rhinestones, on the right. White glossy inside. Size: normal coffee mug. Comes in: a pink-and-gold window box (not used in videos unless asked).

Product name used on screen: Dolly Parton book stack mug (creator confirmed rights to use the name). Call-to-action keyword: "Dolly" — only if the creator has the rights to use the name (see CLAUDE.md, rule 13).

## Reference images (upload once, IDs go to state/media.json)
| key | file | use |
|---|---|---|
| mug_front | refs/front.jpg | every mug shot |
| mug_spines | refs/spines.jpg | every mug shot (the spine titles and designs) |
| mug_side | refs/side.jpg | handle shots |
| mug_box | refs/box.jpg | unboxing shots (B-roll and start frames) |
| mug_detail | refs/detail.jpg | close-ups of the glaze and print |

Every mug shot attaches `mug_front` AND `mug_spines`. Put the files in `products/book-mug/refs/` with exactly these names.

## Motion clip (B-roll source)
`motion/mug-motion.mp4` — 6–7 s, 9:16, one person at home who holds the mug up to the camera (reveal), sips or pours from it (use), then sets it down and smiles at the camera (call to action). Film it yourself or use a clip you have the rights to. Key in state/media.json: `motion`. Run `python3 engine/tools.py cuts motion/mug-motion.mp4` once and note the three cut times here: (not provided yet — first video copied the reference's own shots instead).

## Music
`products/book-mug/music/` — only music you have the rights to use (a licensed track or your own). Creator chose: no music for now (natural sounds only). Cue: `music_start` (none yet, see `python3 engine/tools.py drop <song>`), `music_vol` 0.75 (0.45 if the hook has speech), `orig_vol` 1.0.

## B-roll (always a new person + a new room) — Kling 4.0 video-edit
Call `generate_video_batch` (or `generate_video`) with:
- `model: "kling4_0"`, `mode: "video-edit"`, `resolution: "1080p"`, `aspect_ratio: "9:16"`, `duration: 7`.
- `medias` in THIS order:
  1. `motion` (role `video_references`)
  2. character photo (role `image_references`) = Image 1 — if she wears a skirt, shorts or a dress in the photo, crop to head + shoulders first (`tools.py crop`) so the filter does not refuse it
  3. room photo (role `image_references`) = Image 2
  4. mug_front (role `image_references`) = Image 3
  5. mug_spines (role `image_references`) = Image 4
  6. mug_side (role `image_references`) = Image 5

Prompt (fill the `<...>`):
```
Edit the input video. Keep EXACTLY the same three shots, the same cuts, the same camera position and framing, the same hand and body movements and the same timing as the input video. Change only the person, the room and the mug.

REPLACEMENTS IN EVERY FRAME:
- PERSON: exactly the woman of Image 1 — same face, same <hair>, same build. She wears <outfit, e.g. a cozy knit sweater>, the same in every shot. Never the woman or the clothes of the input video.
- ROOM: exactly the room of Image 2 — <describe what you SEE in the room photo: walls, window, sofa or bed, rug, lights>, soft daylight. Only what is in Image 2; do not add furniture. Nothing stands between the camera and her: her face and the mug are always clearly visible.
- MUG: exactly the mug of Images 3–5, reproduced one to one in every frame. <short product description from PRODUCT.md>. The book spines and titles are exactly as in Image 4. Never the mug of the input video.

SHOT 1 (0.0–<cut1> s): she lifts the mug up to the camera at face height, the book spines facing the lens, and smiles.
SHOT 2 (<cut1>–<cut2> s): she <sips / pours a drink into it>, the mug stays in her hands the whole time.
SHOT 3 (<cut2>–<end> s): she lowers the mug and looks into the camera with a warm, happy expression.

QUALITY: UGC style, natural, real iPhone video. LIGHT: very soft, very natural daylight, low contrast, true colours; no harsh light, no HDR, no glow, no CGI look. MOTION: smooth natural movements with real weight, no morphing, no flicker, no objects changing shape between frames. Correct hands with five fingers. No text, no logos. Silent video, no sound.
```
After it finishes: `python3 engine/tools.py cuts output/<name>/broll.mp4` gives the shot cuts. Use only times inside the safe segments that `broll-check` prints.

## Standard edit order (ALWAYS this order)
1. hook clip(s) with `"audio": true`
2. broll.mp4 SHOT 1 — the reveal (mug up to the camera)
3. broll.mp4 SHOT 2 — the use (sip or pour)
4. broll.mp4 SHOT 3 — the call to action (warm look at the camera), with the CTA text

Texts: `"size": 76, "y": 0.08` (top, so it never covers the face), 2–3 lines with `\n`. The reveal text starts at SHOT 1; the call-to-action text starts at SHOT 3.

Text patterns that match this format (fill with the creator's words; copy the reference's wording when the video is copied):
- Hook: `<place, e.g. Grandma's kitchen>\n<what is playing or happening>`
- Reveal: `And her new favorite mug 😭`
- Call to action: `Comment <KEYWORD>\nif you want one!`
